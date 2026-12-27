sap.ui.define(["sap/ui/core/library"], function (coreLibrary) {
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
  };
});
