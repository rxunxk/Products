sap.ui.define(
  ["sap/ui/model/json/JSONModel", "sap/ui/model/BindingMode"],
  function (JSONModel, BindingMode) {
    "use strict";

    return {
      createNewInputModel() {

        // Use this commented snippet to live monitor the model
        // for changes, like state monitoring in react apps
        // const oModel = new JSONModel({
        //     Name: "",
        //     Category: "",
        //     Price: "",
        //     ReleaseDate: null,
        //     DiscontinuedDate: null,
        // });

        // oModel.setDefaultBindingMode(BindingMode.TwoWay);
        // oModel.attachPropertyChange(oEvent => {
        //     console.log(oEvent.getParameter("path"), oEvent.getParameter("value"));
        // })

        // return oModel;

        return new JSONModel({
          Name: "",
          Category: "",
          Price: "",
          ReleaseDate: null,
          DiscontinuedDate: null,
        }).setDefaultBindingMode(BindingMode.TwoWay);
      },

      createValidationModel() {
        return new JSONModel({
          Name: true,
          Category: true,
          Price: true,
          ReleaseDate: true,
          DiscontinuedDate: true,
        }).setDefaultBindingMode(BindingMode.TwoWay);
      }
    };
  },
);
