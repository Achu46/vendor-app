import OnboardingScreen from '../components/OnboardingScreen';

export default function Onboard5({ navigation }) {
  return (
    <OnboardingScreen
      title="Book Services with Ease"
      subtitle="Schedule services, manage bookings, and get updates instantly."
      image={require('../assets/images/illus2.png')}
      variant="illustration"
      onNext={() => navigation.navigate('Onboard6')}
    />
  );
}
