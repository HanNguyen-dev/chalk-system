import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CONTROL_TYPE, Question, QuestionOption } from '../domain/question.model';
import * as ExamData from '../resources/exam.json';

interface ExamState {
  currQuestionIdx: number,
  questionsOrder: string[],
  exam: { [key:string]: Question };
}

const initialState: ExamState = {
  currQuestionIdx: 0,
  questionsOrder: [ '1', '2', '3', '4' ],
  exam: ExamData as { [key:string]: Question }
}

const examSlice = createSlice({
  name: 'exam',
  initialState,
  reducers: {
    reset(state) {
      state = initialState
    },
    previousQuestion(state) {
      state.currQuestionIdx--;
    },
    nextQuestion(state) {
      state.currQuestionIdx++;
    },
    answerQuestion(state, action: PayloadAction<QuestionOption[]>) {
      let question = state.exam[action.payload[0].questionId];
      let pair = action.payload[0];
      if (action.payload.length > 0) {
        action.payload.slice(1).forEach((currPair: QuestionOption) => {
          const tempQuestion = question.options[Number(pair.option)].question;
          question = tempQuestion || question;
          pair = currPair;
        });
      }
      switch (question.controlType) {
        case CONTROL_TYPE.INPUT:
          question.options[0].label = pair.option;
          question.answers = pair.option ? ['0'] : [];
          break;
        case CONTROL_TYPE.CHECKBOX:
          const index = question.answers.indexOf(pair.option);
          index > -1 ?
            question.answers.splice(index, 1) :
            question.answers.push(pair.option);
          break;
        default:
          question.answers = [pair.option];
      }
    },
    setCurrentQuestion(state, action: PayloadAction<number>) {
      state.currQuestionIdx = action.payload;
    }
  }

});

export const { reset, nextQuestion, answerQuestion, previousQuestion, setCurrentQuestion } = examSlice.actions;
export default examSlice.reducer;