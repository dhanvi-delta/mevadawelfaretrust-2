# CRM: move "Search by village" from Payment.aspx to Index.aspx

For whoever maintains the CRM. This repository does not hold the CRM code. The markup below is
rebuilt from the pages as served; compare it with the real `.aspx` files before pasting.
Only reads are needed: no table or data changes.

## 1. `Index.aspx`

Paste after the "Member Name" row (the one with `txtRegistrationName` and `hfCcode`) and before
the `DivFORMNEW` search button:

```aspx
<div class="mevada-divider-or">
    <span>OR / અથવા</span>
</div>
<div class="row">
    <div class="col-sm-8 col-sm-offset-2">
        <div class="row">
            <div class="col-sm-6">
                <div class="mevada-form-group">
                    <asp:Label ID="lblVillage" runat="server" CssClass="mevada-form-label" Text="Village (ગામ):" />
                    <asp:DropDownList ID="ddlVillage" runat="server" CssClass="form-control"
                        AutoPostBack="true" OnSelectedIndexChanged="ddlVillage_SelectedIndexChanged" />
                    <asp:HiddenField ID="hfVillageId" runat="server" />
                </div>
            </div>
            <div class="col-sm-6">
                <div class="mevada-form-group">
                    <asp:Label ID="Label4" runat="server" CssClass="mevada-form-label" Text="Member Name (ગામ મુજબ સભ્ય):" />
                    <asp:DropDownList ID="ddlMember" runat="server" CssClass="form-control"
                        AutoPostBack="true" OnSelectedIndexChanged="ddlMember_SelectedIndexChanged" />
                </div>
            </div>
        </div>
    </div>
</div>
```

## 2. `Index.aspx.cs`

- Copy from `Payment.aspx.cs` the code that fills `ddlVillage` (on first load, `!IsPostBack`) and `ddlMember`.
- Add `ddlVillage_SelectedIndexChanged`: fill `ddlMember` for the chosen village.
- Add `ddlMember_SelectedIndexChanged`: put the chosen member's code in `hfCcode` and run the
  same code the name search already runs.

## 3. Remove from `Payment.aspx`

Delete the second "OR / અથવા" divider and the row holding `ddlVillage`, `hfVillageId` and
`ddlMember`. In `Payment.aspx.cs`, delete the code that refers to those three controls, or the
page will not compile.

## Before publishing

`Index.aspx` changes a member's address and mobile number, and shows no login or OTP. A village
list makes it easy to open other members' records. Ask for an OTP on the registered mobile
before showing or saving details.
