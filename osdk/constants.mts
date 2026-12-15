export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4759" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-475-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.householdapplianceretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4759" as const;
export const ONTOLOGY_DISPLAY_NAME = "Household Appliance Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4759 specialized retail operations covering appliance/furniture/lighting merchandise sales, inventory, warranty registration, delivery scheduling, and vendor supply-order coord" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/household-appliance-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "entityId",
  "MerchandiseItem": "entityId",
  "WarrantyRegistration": "entityId",
  "DeliverySchedule": "entityId",
  "VendorSupplyOrder": "entityId",
  "DefectDisputeConcern": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-sale": {
    "objectType": "RetailTransaction",
    "primaryKey": "entityId"
  },
  "register-warranty": {
    "objectType": "WarrantyRegistration",
    "primaryKey": "entityId"
  },
  "schedule-delivery": {
    "objectType": "DeliverySchedule",
    "primaryKey": "entityId"
  },
  "place-vendor-order": {
    "objectType": "VendorSupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-defect-concern": {
    "objectType": "DefectDisputeConcern",
    "primaryKey": "entityId"
  },
  "resolve-concern": {
    "objectType": "DefectDisputeConcern",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
