import FormGroup from "@mui/material/FormGroup";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Question } from "../../../../domain/question.model";


export default function CheckboxQuestion(props: { question: Question, onChange: any }) {
  const options = props.question.options;
  return (
    <FormGroup>
      {props.question.orderOfOptions.map(optionId => (
        <FormControlLabel key={options[optionId].id}
                          control={<Checkbox
                                      checked={props.question.answers.includes(options[optionId].id)}
                                      name={options[optionId].id}
                                      onChange={(event) => props.onChange(event.target.name)}/>} label={options[optionId].label} />
      ))}
    </FormGroup>
  );
}