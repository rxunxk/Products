sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/library",
    "sap/ui/core/Fragment",
    "com/raunak/products/model/models",
    "com/raunak/products/model/formatter",
    "sap/ui/model/Sorter",
    "sap/ui/model/Filter"
  ],
  function (Controller, coreLibrary, Fragment, models, formatter, Sorter, Filter) {
    "use strict";

    return Controller.extend("com.raunak.products.controller.App", {
      formatter: formatter,

      onPressCreateNewProduct: function (oEvent) {
        const oData = this.getView().getModel("input").getData();

        const productModel = this.getView().getModel("product");

        if (!this._validate()) return;

        productModel.getData().items.push({
          Name: oData.Name,
          Category: oData.Category,
          Price: oData.Price,
          Currency: "INR",
          ReleaseDate: oData.ReleaseDate,
          DiscontinuedDate: oData.DiscontinuedDate,
        });

        productModel.refresh();

        this._createNewProductDialog.close();
      },

      onPressDelete: function (oEvent) {
        const oItem = oEvent.getParameter("listItem");

        // this.getView().byId("idProductList").removeItem(oItem);

        const oProductModel = this.getView().getModel("product");
        const iIndex = oItem
          .getBindingContext("product")
          .getPath()
          .split("/")
          .pop();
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

      onSortButtonPressed: function () {
        if (this._oSortDialog) {
          this._oSortDialog.open();
        } else {
          Fragment.load({
            id: this.getView().getId(),
            name: "com.raunak.products.view.fragments.SortDialog",
            controller: this,
          }).then((oDialog) => {
            this._oSortDialog = oDialog;
            this.getView().addDependent(oDialog);
            oDialog.open();
          });
        }
      },

      onSortDialogConfirm: function (oEvent) {
        const oBinding = this.getView()
          .byId("idProductList")
          .getBinding("items");

        const oSortItem = oEvent.getParameter("sortItem");
        const bDescending = oEvent.getParameter("sortDescending");

        oBinding.sort(
          oSortItem ? [new Sorter(oSortItem.getKey(), bDescending)] : [],
        );
      },

      onGroupButtonPressed: function () {
        if (this._oGroupDialog) {
          this._oGroupDialog.open();
        } else {
          Fragment.load({
            id: this.getView().getId(),
            name: "com.raunak.products.view.fragments.GroupDialog",
            controller: this,
          }).then((oDialog) => {
            this._oGroupDialog = oDialog;
            this.getView().addDependent(oDialog);
            oDialog.open();
          });
        }
      },

      onGroupDialogConfirm: function (oEvent) {
        const oGroupItem = oEvent.getParameter("groupItem");
        const bDescending = oEvent.getParameter("groupDescending");

        this.getView()
          .byId("idProductList")
          .getBinding("items")
          .sort(
            oGroupItem
              ? [new Sorter(oGroupItem.getKey(), bDescending, true)]
              : [],
          );
      },

      onProductDialogClose: function () {
        this.getOwnerComponent().setModel(
          models.createNewInputModel(),
          "input",
        );
        this.getOwnerComponent().setModel(
          models.createValidationModel(),
          "input",
        );
      },

      onFilterButtonPressed () {
        if (this._oFilterDialog) {
          this._oFilterDialog.open();
        } else {
          Fragment.load({
            id: this.getView().getId(),
            name: "com.raunak.products.view.fragments.FilterDialog",
            controller: this
          }).then(oDialog => {
            this._oFilterDialog = oDialog;
            this.getView().addDependent(oDialog);
            oDialog.open();
          })
        }
      },

      onFiterDialogConfirm(oEvent) {
        const aFilterItems = oEvent.getParameter("filterItems");
        const sFilterString = oEvent.getParameter("filterString");

        const aFilters = [];

        aFilterItems.forEach(oFilterItem => {
          const [sPath, sOperator, sValue1, sValue2] = oFilterItem.getKey().split('__');
          aFilters.push(new Filter(sPath, sOperator, sValue1, sValue2));
        })

        this.getView().byId("idFilterToolbar").setVisible(true);
        this.getView().byId("idFilterToolbarText").setText(sFilterString);
        this.getView().byId("idProductList").getBinding("items").filter(aFilters);
      },

      onFilterReset(oEvent) {
        this.getView().byId("idFilterToolbar").setVisible(false);
        console.log(oEvent);
      },

      _validate: function () {
        const oInputModel = this.getView().getModel("input").getData();
        const oValidateModel = this.getView().getModel("valid");

        oValidateModel.setProperty("/Name", !!oInputModel.Name);
        oValidateModel.setProperty("/Category", !!oInputModel.Category);
        oValidateModel.setProperty("/Price", !!oInputModel.Price);
        oValidateModel.setProperty("/ReleaseDate", !!oInputModel.ReleaseDate);

        return !Object.values(oValidateModel.getData()).includes(false);
      },
    });
  },
);
