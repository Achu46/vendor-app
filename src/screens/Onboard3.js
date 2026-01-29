import OnboardingScreen from '../components/OnboardingScreen';

export default function Onboard3({ navigation }) {
  return (
    <OnboardingScreen
      title="Manage Your Jobs"
      subtitle="Accept and manage bookings through your dashboard."
      image={require('../assets/images/onboard3.png')}
      onNext={() => navigation.replace('Onboard4')}
    />
  );
}
