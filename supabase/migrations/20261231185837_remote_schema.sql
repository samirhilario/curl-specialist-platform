SET local check_function_bodies = off;

CREATE TABLE "public"."client_products" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "client_id"  uuid,
  "name"       text                     NOT NULL,
  "created_at" timestamp with time zone DEFAULT now(),
  CONSTRAINT "client_products_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."client_products"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."clients" (
  "id"                         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"                       text                     NOT NULL,
  "phone"                      text,
  "curl_type"                  text,
  "porosity"                   text,
  "notes"                      text,
  "created_at"                 timestamp with time zone DEFAULT now(),
  "date_of_birth"              date,
  "email"                      text,
  "address"                    text,
  "city"                       text,
  "state"                      text,
  "zip_code"                   text,
  "work_phone"                 text,
  "home_phone"                 text,
  "occupation"                 text,
  "employer"                   text,
  "allergies"                  text,
  "referred_by"                text,
  "preferred_appointment_day"  text,
  "preferred_appointment_time" time without time zone,
  "client_remarks"             text,
  CONSTRAINT "clients_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."clients"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."hair_assessments" (
  "id"                     uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "client_id"              uuid                     NOT NULL,
  "assessment_date"        date                     NOT NULL DEFAULT CURRENT_DATE,
  "curl_type"              text,
  "density"                text,
  "texture"                text,
  "porosity"               text,
  "surface_texture"        text,
  "hydration_level"        text,
  "elasticity"             text,
  "hair_condition_rating"  smallint,
  "hair_condition_notes"   text,
  "scalp_condition_rating" smallint,
  "scalp_condition_notes"  text,
  "preferred_cut_style"    text,
  "assessment_notes"       text,
  "created_at"             timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"             timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "hair_assessments_hair_condition_rating_check" CHECK (((hair_condition_rating >= 1) AND (hair_condition_rating <= 10))),
  CONSTRAINT "hair_assessments_pkey" PRIMARY KEY (id),
  CONSTRAINT "hair_assessments_scalp_condition_rating_check" CHECK (((scalp_condition_rating >= 1) AND (scalp_condition_rating <= 10)))
);

ALTER TABLE "public"."hair_assessments"
  ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.set_hair_assessment_updated_at()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  new.updated_at = now();
  return new;
end;
$function$;

ALTER TABLE "public"."client_products"
  ADD CONSTRAINT "client_products_client_id_fkey" FOREIGN KEY (client_id) REFERENCES public.clients(id) ON DELETE CASCADE;

ALTER TABLE "public"."hair_assessments"
  ADD CONSTRAINT "hair_assessments_client_id_fkey" FOREIGN KEY (client_id) REFERENCES public.clients(id) ON DELETE CASCADE;

CREATE INDEX hair_assessments_client_date_idx ON public.hair_assessments USING btree (client_id, assessment_date DESC, created_at DESC);

CREATE TRIGGER hair_assessments_updated_at
  BEFORE UPDATE ON public.hair_assessments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_hair_assessment_updated_at();

GRANT EXECUTE ON FUNCTION "public"."set_hair_assessment_updated_at"() TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."set_hair_assessment_updated_at"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."set_hair_assessment_updated_at"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."set_hair_assessment_updated_at"() TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."client_products" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."client_products" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."client_products" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."client_products" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."clients" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."clients" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."clients" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."clients" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."hair_assessments" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."hair_assessments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."hair_assessments" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."hair_assessments" TO "service_role";

