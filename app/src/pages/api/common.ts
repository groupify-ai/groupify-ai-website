import { Schema } from "@/lib/lib";

interface HTTPError {
  status: number;
  message: string;
}

const MY_CMS_SECRET = "12abwl312310af231k2j31";

type RequestBody =
  | { event: "items.create"; key: string; collection: keyof Schema }
  | { event: "items.update"; keys: string[]; collection: keyof Schema }
  | { event: "items.delete"; collection: keyof Schema };

export type { HTTPError, RequestBody };
export { MY_CMS_SECRET };
