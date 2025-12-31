import { useTranslations } from "next-intl"

const useGenderOptions = () => {
  const tAuth = useTranslations("AuthPage")
  return [
    { label: tAuth("male"), value: "male" },
    { label: tAuth("female"), value: "female" },
    { label: tAuth("other"), value: "other" }
  ]
}

export default useGenderOptions
