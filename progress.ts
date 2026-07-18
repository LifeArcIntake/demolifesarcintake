export const intakeProgress = {
  person: 0,
  lifeEvent: 0,
  relationships: 0,
  assets: 0,
  liabilities: 0,
  documents: 0
};

export const getOverallProgress = () => {
  return Math.min(100, 
    intakeProgress.person + 
    intakeProgress.lifeEvent + 
    intakeProgress.relationships + 
    intakeProgress.assets + 
    intakeProgress.liabilities + 
    intakeProgress.documents
  );
};
