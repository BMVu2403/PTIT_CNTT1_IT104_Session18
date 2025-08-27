import Increase from "./components/PTIT_CNTT1_IT104_Session18_Bai01/Increase";
import UserList from "./components/PTIT_CNTT1_IT104_Session18_Bai02/UserList";
import LoginForm from "./components/PTIT_CNTT1_IT104_Session18_Bai03/LoginForm";
import ColorPicker from "./components/PTIT_CNTT1_IT104_Session18_Bai04/ColorPicker";
import InputText from "./components/PTIT_CNTT1_IT104_Session18_Bai05/InputText";
import InputRadio from "./components/PTIT_CNTT1_IT104_Session18_Bai06/InputRadio";
import TodoApp from "./components/PTIT_CNTT1_IT104_Session18_Bai07,08/TodoApp";

export default function App() {
  return (
    <div>
      <Increase />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <UserList />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <LoginForm />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <ColorPicker />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <InputText />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <InputRadio />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <TodoApp />
    </div>
  );
}
