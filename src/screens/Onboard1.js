import OnboardingScreen from '../components/OnboardingScreen';

export default function Onboard1({ navigation }) {
  return (
    <OnboardingScreen
      title="Welcome Partners"
      subtitle="Join LabourBook for access to new job opportunities"
      image={require('../assets/images/onboard1.png')}
      onNext={() => navigation.navigate('Onboard2')}
    />
  );
}
