export interface Question {
  id: string;
  label: string;
  orderOfOptions: string[];
  options: { [key: string]: Option };
  controlType: CONTROL_TYPE;
  answers: string[];
}

export interface Option {
  id: string;
  label: string;
}

export enum CONTROL_TYPE {
  RADIO = 'RADIO',
  CHECKBOX = 'CHECKBOX',
  INPUT = 'INPUT',
}