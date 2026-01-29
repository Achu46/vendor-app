import OnboardingScreen from '../components/OnboardingScreen';

export default function Onboard2({ navigation }) {
  return (
    <OnboardingScreen
      title="Receive Job Leads"
      subtitle="Get notified of opportunities that match you skills."
      image={require('../assets/images/onboard2.png')}
      onNext={() => navigation.navigate('Onboard3')}
    />
  );
}
