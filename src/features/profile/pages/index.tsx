import ChangePassword from "../components/ChangePassword"
import ContactInformation from "../components/contact-information"
import PersonalInformation from "../components/PersonalInformation"
import ProfilePicture from "../components/profile-picture"

const Profile = () => (
  <div className="space-y-6">
    <ProfilePicture />
    <PersonalInformation />
    <ContactInformation />
    <ChangePassword />
  </div>
)

export default Profile
