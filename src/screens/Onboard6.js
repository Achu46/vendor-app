import OnboardingScreen from '../components/OnboardingScreen';

export default function Onboard6({ navigation }) {
  return (
    <OnboardingScreen
      title="Secure & Track Your Services"
      subtitle="Track service progress in real time with secure payments."
      image={require('../assets/images/illus3.png')}
      variant="illustration"
      onNext={() => navigation.replace('Auth')}
    />
  );
}
