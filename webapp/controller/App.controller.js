sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/library",
    "sap/ui/core/Fragment",
    "com/raunak/products/model/models",
    "com/raunak/products/model/formatter"
  ],
  function (
    Controller,
    coreLibrary,
    Fragment,
    models,
    formatter
  ) {
    "use strict";

    return Controller.extend("com.raunak.products.controller.App", {

      formatter: formatter,

      onPressCreateNewProduct: function (oEvent) {
        const oData = this.getView().getModel("input").getData();
        
        const productModel = this.getView().getModel("product");

        if(!this._validate()) return;

        productModel.getData().items.push({
          Name: oData.Name,
          Category: oData.Category,
          Price: oData.Price,
          Currency: "INR",
          ReleaseDate: oData.ReleaseDate,
          DiscontinuedDate: oData.DiscontinuedDate
        });

        productModel.refresh();

        this._createNewProductDialog.close();
      },

      onPressDelete: function (oEvent) {
        const oItem = oEvent.getParameter("listItem");

        // this.getView().byId("idProductList").removeItem(oItem);

        const oProductModel = this.getView().getModel("product");
        const iIndex = oItem.getBindingContext("product").getPath().split("/").pop();
        oProductModel.getData().items.splice(iIndex, 1);

        oProductModel.refresh();
      },

      onPressAddNewProduct: function () {
        if (!this._createNewProductDialog) {
          Fragment.load({
            id: this.getView().getId(),
            name: "com.raunak.products.view.fragments.CreateNewProduct",
            controller: this,
          }).then((oDialog) => {
            this.getView().addDependent(oDialog);
            this._createNewProductDialog = oDialog;
            oDialog.open();
          });
        } else {
          this._createNewProductDialog.open();
        }
      },

      onCancelNewProduct: function () {
        this._createNewProductDialog.close();
      },

      onProductDialogClose: function () {
        this.getOwnerComponent().setModel(models.createNewInputModel(), "input");
        this.getOwnerComponent().setModel(models.createValidationModel(), "input");
      },

      _validate: function (){
        const oInputModel = this.getView().getModel("input").getData();
        const oValidateModel = this.getView().getModel("valid");

        oValidateModel.setProperty("/Name", !!oInputModel.Name);
        oValidateModel.setProperty("/Category", !!oInputModel.Category);
        oValidateModel.setProperty("/Price", !!oInputModel.Price);
        oValidateModel.setProperty("/ReleaseDate", !!oInputModel.ReleaseDate);

        return !Object.values(oValidateModel.getData()).includes(false);
      }
    });
  },
);
