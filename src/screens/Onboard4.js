import OnboardingScreen from '../components/OnboardingScreen';

export default function Onboard4({ navigation }) {
  return (
    <OnboardingScreen
      title="Grow Your Business"
      subtitle="Expand your business with a steady stream of clients."
      image={require('../assets/images/onboard4.png')}
      onNext={() => navigation.replace('Auth')}
    />
  );
}
