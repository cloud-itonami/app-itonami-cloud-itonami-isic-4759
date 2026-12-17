import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRetailTransaction = defineObject({
  apiName: "RetailTransaction",
  displayName: "Retail Transaction",
  pluralDisplayName: "Retail Transactions",
  description: "A logged sales transaction for household appliances, furniture, or lighting equipment at a specialized store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionCode: str(),
    totalAmount: dbl(),
    currencyCode: str(),
    occurredAt: ts(),
    isReturn: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMerchandiseItem = defineObject({
  apiName: "MerchandiseItem",
  displayName: "Merchandise Item",
  pluralDisplayName: "Merchandise Items",
  description: "An individual household appliance, furniture piece, or lighting product tracked in store inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    productName: str(),
    categoryCode: str(),
    unitPrice: dbl(),
    stockQuantity: int(),
    isDiscontinued: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarrantyRegistration = defineObject({
  apiName: "WarrantyRegistration",
  displayName: "Warranty Registration",
  pluralDisplayName: "Warranty Registrations",
  description: "A customer warranty enrollment record linking a purchased merchandise item to warranty coverage terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationCode: str(),
    coverageMonths: int(),
    registeredAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliverySchedule = defineObject({
  apiName: "DeliverySchedule",
  displayName: "Delivery Schedule",
  pluralDisplayName: "Delivery Schedules",
  description: "A scheduled delivery-and-installation appointment for a household appliance or furniture order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appointmentCode: str(),
    scheduledDate: ts(),
    installationRequired: bool(),
    assignedTechnicianId: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSupplyOrder = defineObject({
  apiName: "VendorSupplyOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered vendor to replenish household appliance or furniture inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    vendorId: str(),
    totalCost: dbl(),
    orderedAt: ts(),
    isReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefectDisputeConcern = defineObject({
  apiName: "DefectDisputeConcern",
  displayName: "Defect Dispute Concern",
  pluralDisplayName: "Defect Dispute Concerns",
  description: "A flagged warranty claim, product defect report, or customer dispute related to household merchandise.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    severityLevel: str(),
    reportedAt: ts(),
    isResolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTransactionContainsItem = defineLink({
  apiName: "transactionContainsItem",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "items",
      displayName: "items",
      pluralDisplayName: "items",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchandiseItem,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemHasWarranty = defineLink({
  apiName: "itemHasWarranty",
  one: {
    object: objMerchandiseItem,
    metadata: {
      apiName: "warranties",
      displayName: "warranties",
      pluralDisplayName: "warranties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarrantyRegistration,
    metadata: {
      apiName: "item",
      displayName: "item",
      pluralDisplayName: "item",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionTriggersDelivery = defineLink({
  apiName: "transactionTriggersDelivery",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverySchedule,
    metadata: {
      apiName: "transaction",
      displayName: "transaction",
      pluralDisplayName: "transaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorFulfillsOrder = defineLink({
  apiName: "vendorFulfillsOrder",
  one: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "suppliedItems",
      displayName: "suppliedItems",
      pluralDisplayName: "suppliedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchandiseItem,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemHasConcern = defineLink({
  apiName: "itemHasConcern",
  one: {
    object: objMerchandiseItem,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefectDisputeConcern,
    metadata: {
      apiName: "item",
      displayName: "item",
      pluralDisplayName: "item",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogRetailSale = defineCreateObjectAction({
  objectType: objRetailTransaction,
  apiName: "log-retail-sale",
  displayName: "Log Retail Sale",
  description: "Records a new retail transaction for household appliance, furniture, or lighting merchandise sold at the specialized store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionCode: reqStr(),
    totalAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWarranty = defineCreateObjectAction({
  objectType: objWarrantyRegistration,
  apiName: "register-warranty",
  displayName: "Register Warranty",
  description: "Creates a warranty enrollment record linking a purchased merchandise item to its coverage terms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationCode: reqStr(),
    coverageMonths: reqInt(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleDelivery = defineCreateObjectAction({
  objectType: objDeliverySchedule,
  apiName: "schedule-delivery",
  displayName: "Schedule Delivery",
  description: "Books a delivery-and-installation appointment for a merchandise order requiring fulfillment coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appointmentCode: reqStr(),
    scheduledDate: reqTs(),
    installationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceVendorOrder = defineCreateObjectAction({
  objectType: objVendorSupplyOrder,
  apiName: "place-vendor-order",
  displayName: "Place Vendor Order",
  description: "Initiates a supply purchase order with a registered vendor to replenish store inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    vendorId: reqStr(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDefectConcern = defineCreateObjectAction({
  objectType: objDefectDisputeConcern,
  apiName: "flag-defect-concern",
  displayName: "Flag Defect Concern",
  description: "Opens a warranty claim, defect report, or dispute record for a merchandise item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severityLevel: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveConcern = defineCreateObjectAction({
  objectType: objDefectDisputeConcern,
  apiName: "resolve-concern",
  displayName: "Resolve Concern",
  description: "Marks a defect or dispute concern as resolved with resolution notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severityLevel: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
