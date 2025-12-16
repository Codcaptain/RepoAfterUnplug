sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/incture/form/project1/model/formatter" 
], (Controller, meenakshi) => {
    "use strict";

    return Controller.extend("com.incture.form.project1.controller.View1", {
        formatter: meenakshi,
        onInit() { 
        },
        onClearSelection: function (oEvent) {
            var oSelectedKey = oEvent.getSource().getSelectedKey();
            if (oSelectedKey == "ContentSync" || oSelectedKey == "ReportIssue") {
                this.getView().byId("idActivity").setSelectedItem(null);
            }
        },
        
        handleUploadComplete: function (oEvent) {

            var sResponse = "File upload complete. Status: 200",
                iHttpStatusCode = parseInt(/\d{3}/.exec(sResponse)[0]),
                sMessage;

            if (sResponse) {
                sMessage = iHttpStatusCode === 200 ? sResponse + " (Upload Success)" : sResponse + " (Upload Error)";
                MessageToast.show(sMessage);
            }
        },

        handleUploadPress: function () {
            var oFileUploader = this.byId("fileUploader");
            if (!oFileUploader.getValue()) {
                MessageToast.show("Choose a file first");
                return;
            }
            oFileUploader.checkFileReadable().then(function () {
                oFileUploader.upload();
            }, function (error) {
                MessageToast.show("The file cannot be read. It may have changed.");
            }).then(function () {
                oFileUploader.clear();
            });
        },

        handleTypeMissmatch: function (oEvent) {
            var aFileTypes = oEvent.getSource().getFileType();
            aFileTypes.map(function (sType) {
                return "*." + sType;
            });
            MessageToast.show("The file type *." + oEvent.getParameter("fileType") +
                " is not supported. Choose one of the following types: " +
                aFileTypes.join(", "));
        },

        handleValueChange: function (oEvent) {
            MessageToast.show("Press 'Upload File' to upload file '" +
                oEvent.getParameter("newValue") + "'");
        }
       
    });
});