sap.ui.define(
  ["sap/ui/core/library", "sap/m/GroupHeaderListItem"],
  function (coreLibrary, GroupHeaderListItem) {
    "use strict";

    return {
      formatAvailabilityText(dDiscontinuedDate) {
        const oBundle = this.getOwnerComponent()
          .getModel("i18n")
          .getResourceBundle();
        return dDiscontinuedDate && new Date(dDiscontinuedDate) < new Date()
          ? oBundle.getText("unavailable")
          : oBundle.getText("available");
      },

      formatAvailabilityState(dDiscontinuedDate) {
        return dDiscontinuedDate && new Date(dDiscontinuedDate) < new Date()
          ? coreLibrary.ValueState.Error
          : coreLibrary.ValueState.Success;
      },

      formatCategory(sKey) {
        switch (sKey) {
          case "0":
            return "Food";
          case "1":
            return "Beverages";
          case "2":
            return "Electronics";
          default:
            return "Unknown";
        }
      },

      formatGroupHeader(oCategory) {
        switch (oCategory.key) {
          case "0":
            return new GroupHeaderListItem({ title: "Food" });
          case "1":
            return new GroupHeaderListItem({ title: "Beverages" });
          case "2":
            return new GroupHeaderListItem({ title: "Electronics" });
          default:
            return new GroupHeaderListItem({ title: "Unknown" });
        }
      },
    };
  },
);
