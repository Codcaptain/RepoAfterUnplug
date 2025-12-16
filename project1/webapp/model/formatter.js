sap.ui.define([], function () {
    "use strict";
    return {
        fnHandleReqTypeBasedVisibility: function (requestType) {
            if (requestType == "UsrPrvsing") return true;
            return false;
        },
        fnHandleReqTypeContentSync: function (requestType) {
            if (requestType == "ContentSync") return true;
            return false;
        },
        fnHandleReportIssue: function (requestType) {
            if (requestType == "ReportIssue") return true;
            return false;
        },
        fnHandleActivityVisibility: function (userActivity) {
            if (userActivity == "create") return true;
            return false;
        },
        fnHandleActivityEditVisibility: function (userActivity) {
            if (userActivity == "edit") return true;
            return false;
        },
        fnHandleActivityDeleteVisibility: function (userActivity) {
            if (userActivity == "delete") return true;
            return false;
        },
        fnHandleUserTypeExternalVisibility: function (userType) {
            if (userType == "External") return true;
            return false;
        },
        fnHandleUserTypeVisibility: function (userType) {
            if (userType == "External" || userType == "Internal") return true;
            return false;
        },
        fnHandleUserTypeInternalVisibility: function (userType) {
            if ( userType == "Internal") return true;
            return false;
        }
        
    };
});
