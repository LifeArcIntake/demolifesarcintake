export interface UserInfoData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organization: string;
  jobTitle: string;
  role: string;
  howDidYouHear: string;
  interest: string;
}

export interface PainQuestionsData {
  collectionMethods: string[];
  challenges: string[];
  timeSpent: string;
  biggestChallenge: string;
}

export interface CoreIntakeData {
  professionalName: string;
  person: string;
  lifeEvent: string;
  relationships: string;
  assets: string;
  liabilities: string;
  documents: string;
}

export interface FeedbackData {
  rating: string;
  easyToUnderstand: string;
  meaningfulInsight: string;
  feltDifferent: string;
  greatestValue: string;
  improvements: string;
  pilotTesting: string;
}

export interface DemoState {
  userInfo: Partial<UserInfoData>;
  painQuestions: Partial<PainQuestionsData>;
  coreIntake: Partial<CoreIntakeData>;
  feedback: Partial<FeedbackData>;
}
