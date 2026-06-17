export type PropDef = {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
};

export type BadgeVariant = "default" | "stable" | "beta" | "new" | "deprecated";
