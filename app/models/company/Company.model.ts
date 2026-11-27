import { InferSchemaType, model, models, Schema } from "mongoose";
/* Vad varje modell ansvarar för
Modell	Ansvar
Company	Företag och företagsstatus
User	Admin och anställda
Availability	Anställdas tillgänglighet
Shift	Schemalagda arbetspass
TimeRecord	Faktisk arbetad tid, in- och utstämpling
Invitation	Inbjudningar till anställda
Session	Inloggade användares sessioner */
const companySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
      required: true,
    },
  },

  {
    timestamps: true,
  },
);

export const Company = models.Company || model("Company", companySchema);

export type CompanyFromDb = InferSchemaType<typeof companySchema>;
