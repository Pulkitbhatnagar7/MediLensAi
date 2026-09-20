/**
 * Educational information about diseases in the training dataset.
 * All content is dataset-derived for academic purposes.
 * NOT medical advice. NOT clinically validated.
 */

export interface DiseaseInfo {
  name: string;
  slug: string;
  datasetNote: string;
  commonSymptoms: string[]; // top symptoms in dataset for this disease
  generalCategory: string;
}

export const DISEASE_INFO: DiseaseInfo[] = [
  { name: 'Fungal infection', slug: 'fungal-infection', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['itching', 'skin rash', 'nodal skin eruptions', 'dischromic patches'], generalCategory: 'Skin' },
  { name: 'Allergy', slug: 'allergy', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['continuous sneezing', 'shivering', 'chills', 'watering from eyes'], generalCategory: 'General' },
  { name: 'GERD', slug: 'gerd', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['stomach pain', 'acidity', 'ulcers on tongue', 'vomiting', 'chest pain'], generalCategory: 'Digestive' },
  { name: 'Chronic cholestasis', slug: 'chronic-cholestasis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['itching', 'vomiting', 'yellowish skin', 'nausea', 'loss of appetite'], generalCategory: 'Digestive' },
  { name: 'Drug Reaction', slug: 'drug-reaction', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['itching', 'skin rash', 'stomach pain', 'burning micturition', 'spotting urination'], generalCategory: 'Skin' },
  { name: 'Peptic ulcer disease', slug: 'peptic-ulcer-disease', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'indigestion', 'loss of appetite', 'abdominal pain'], generalCategory: 'Digestive' },
  { name: 'AIDS', slug: 'aids', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['muscle wasting', 'high fever', 'extra marital contacts', 'fatigue'], generalCategory: 'General' },
  { name: 'Diabetes', slug: 'diabetes', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['fatigue', 'weight loss', 'restlessness', 'lethargy', 'irregular sugar level'], generalCategory: 'General' },
  { name: 'Gastroenteritis', slug: 'gastroenteritis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'sunken eyes', 'dehydration', 'diarrhoea'], generalCategory: 'Digestive' },
  { name: 'Bronchial Asthma', slug: 'bronchial-asthma', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['fatigue', 'cough', 'high fever', 'breathlessness', 'mucoid sputum'], generalCategory: 'Respiratory' },
  { name: 'Hypertension', slug: 'hypertension', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['headache', 'chest pain', 'dizziness', 'loss of balance', 'lack of concentration'], generalCategory: 'Cardiovascular' },
  { name: 'Migraine', slug: 'migraine', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['headache', 'excessive hunger', 'stiff neck', 'depression', 'irritability'], generalCategory: 'Neurological' },
  { name: 'Cervical spondylosis', slug: 'cervical-spondylosis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['back pain', 'weakness', 'dizziness', 'loss of balance', 'neck pain'], generalCategory: 'Musculoskeletal' },
  { name: 'Paralysis (brain hemorrhage)', slug: 'paralysis-brain-hemorrhage', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'weakness', 'altered sensorium', 'stiff neck', 'headache'], generalCategory: 'Neurological' },
  { name: 'Jaundice', slug: 'jaundice', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['itching', 'vomiting', 'yellowish skin', 'dark urine', 'abdominal pain'], generalCategory: 'Digestive' },
  { name: 'Malaria', slug: 'malaria', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['chills', 'vomiting', 'high fever', 'sweating', 'headache', 'nausea'], generalCategory: 'General' },
  { name: 'Chicken pox', slug: 'chicken-pox', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['itching', 'skin rash', 'fatigue', 'lethargy', 'high fever', 'headache'], generalCategory: 'Skin' },
  { name: 'Dengue', slug: 'dengue', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['skin rash', 'chills', 'joint pain', 'vomiting', 'fatigue', 'high fever'], generalCategory: 'General' },
  { name: 'Typhoid', slug: 'typhoid', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['chills', 'vomiting', 'high fever', 'nausea', 'headache', 'constipation'], generalCategory: 'General' },
  { name: 'Hepatitis A', slug: 'hepatitis-a', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['yellowish skin', 'dark urine', 'nausea', 'loss of appetite', 'muscle pain'], generalCategory: 'Digestive' },
  { name: 'Hepatitis B', slug: 'hepatitis-b', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['itching', 'fatigue', 'lethargy', 'yellowish skin', 'dark urine', 'abdominal pain'], generalCategory: 'Digestive' },
  { name: 'Hepatitis C', slug: 'hepatitis-c', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['fatigue', 'yellowish skin', 'nausea', 'loss of appetite', 'family history'], generalCategory: 'Digestive' },
  { name: 'Hepatitis D', slug: 'hepatitis-d', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['joint pain', 'vomiting', 'fatigue', 'loss of appetite', 'yellowish skin', 'dark urine'], generalCategory: 'Digestive' },
  { name: 'Hepatitis E', slug: 'hepatitis-e', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['joint pain', 'vomiting', 'fatigue', 'loss of appetite', 'high fever', 'nausea'], generalCategory: 'Digestive' },
  { name: 'Alcoholic hepatitis', slug: 'alcoholic-hepatitis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'yellowish skin', 'abdominal pain', 'swelling of stomach', 'history of alcohol consumption'], generalCategory: 'Digestive' },
  { name: 'Tuberculosis', slug: 'tuberculosis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['chills', 'vomiting', 'fatigue', 'weight loss', 'cough', 'high fever', 'breathlessness'], generalCategory: 'Respiratory' },
  { name: 'Common Cold', slug: 'common-cold', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['continuous sneezing', 'chills', 'fatigue', 'cough', 'headache', 'runny nose'], generalCategory: 'Respiratory' },
  { name: 'Pneumonia', slug: 'pneumonia', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['chills', 'fatigue', 'cough', 'high fever', 'breathlessness', 'mucoid sputum', 'rusty sputum'], generalCategory: 'Respiratory' },
  { name: 'Dimorphic hemorrhoids (piles)', slug: 'dimorphic-hemorrhoids-piles', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['constipation', 'pain during bowel movements', 'bloody stool', 'irritation in anus'], generalCategory: 'Digestive' },
  { name: 'Heart attack', slug: 'heart-attack', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'breathlessness', 'sweating', 'chest pain'], generalCategory: 'Cardiovascular' },
  { name: 'Varicose veins', slug: 'varicose-veins', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['fatigue', 'cramps', 'prominent veins on calf', 'obesity', 'swollen legs'], generalCategory: 'Cardiovascular' },
  { name: 'Hypothyroidism', slug: 'hypothyroidism', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['fatigue', 'weight gain', 'cold hands and feet', 'mood swings', 'lethargy', 'dizziness'], generalCategory: 'General' },
  { name: 'Hyperthyroidism', slug: 'hyperthyroidism', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['fatigue', 'mood swings', 'weight loss', 'restlessness', 'sweating', 'diarrhoea'], generalCategory: 'General' },
  { name: 'Hypoglycemia', slug: 'hypoglycemia', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'fatigue', 'anxiety', 'sweating', 'headache', 'nausea'], generalCategory: 'General' },
  { name: 'Osteoarthritis', slug: 'osteoarthritis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['joint pain', 'neck pain', 'knee pain', 'hip joint pain', 'swelling joints'], generalCategory: 'Musculoskeletal' },
  { name: 'Arthritis', slug: 'arthritis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['muscle weakness', 'stiff neck', 'swelling joints', 'movement stiffness', 'loss of appetite'], generalCategory: 'Musculoskeletal' },
  { name: '(Vertigo) Paroxysmal Positional Vertigo', slug: 'vertigo-ppv', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['vomiting', 'headache', 'nausea', 'dizziness', 'unsteadiness'], generalCategory: 'Neurological' },
  { name: 'Acne', slug: 'acne', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['skin rash', 'pus filled pimples', 'blackheads', 'scurring'], generalCategory: 'Skin' },
  { name: 'Urinary tract infection', slug: 'urinary-tract-infection', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['burning micturition', 'spotting urination', 'bladder discomfort', 'foul smell of urine'], generalCategory: 'Urinary' },
  { name: 'Psoriasis', slug: 'psoriasis', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['skin rash', 'joint pain', 'skin peeling', 'silver like dusting', 'inflammation of joints'], generalCategory: 'Skin' },
  { name: 'Impetigo', slug: 'impetigo', datasetNote: 'Appears in academic training dataset.', commonSymptoms: ['skin rash', 'high fever', 'blister', 'red sore around nose', 'yellow crust ooze'], generalCategory: 'Skin' },
];

export function getDiseaseBySlug(slug: string): DiseaseInfo | undefined {
  return DISEASE_INFO.find((d) => d.slug === slug);
}

export function getDiseaseByName(name: string): DiseaseInfo | undefined {
  return DISEASE_INFO.find(
    (d) => d.name.toLowerCase() === name.toLowerCase()
  );
}

export function getAllDiseaseNames(): string[] {
  return DISEASE_INFO.map((d) => d.name);
}
