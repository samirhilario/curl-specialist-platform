export type Client = {
  // Basic Information
  id: string
  name: string
  date_of_birth: string | null

  // Contact Information
  phone: string | null
  work_phone: string | null
  home_phone: string | null
  email: string | null

  // Address Information
  address: string | null
  city: string | null
  state: string | null
  zip_code: string | null

  // Employment Information
  occupation: string | null
  employer: string | null

  // Appointment Preferences
  preferred_appointment_day: string | null
  preferred_appointment_time: string | null

  // Client Information
  allergies: string | null
  referred_by: string | null
  client_remarks: string | null

  // Hair Profile
  curl_type: string | null
  porosity: string | null

  // Stylist Notes
  notes: string | null

  // Metadata
  created_at: string
}