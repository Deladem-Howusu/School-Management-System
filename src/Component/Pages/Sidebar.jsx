import {
  ChevronDown,
  ChevronRight,
  FileChartColumn,
  GraduationCap,
  Home,
  Landmark,
  Settings,
} from "lucide-react";
import { useReducer } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function reducer(state, action) {
  switch (action.type) {
    case "hover":
      return { ...state, hoveredItem: action.payload };
    case "unhover":
      return { ...state, hoveredItem: null };
    case "toggle":
      return {
        ...state,
        expandedItem:
          state.expandedItem === action.payload ? null : action.payload,
      };
    default:
      return state;
  }
}

const Sidebar = () => {
  const initialState = { hoveredItem: null, expandedItem: null };

  const [state, dispatch] = useReducer(reducer, initialState);

  const navigate = useNavigate();
  const location = useLocation();
  const handleClick = (path) => {
    navigate(path);
  };

  return (
    <div className="flex flex-col bg-[#152259] sidebar ">
      <div className="flex flex-col justify-between items-center border-b-1 border-[#BDBDBD] py-5">
        <img src="/Ellipse 6.png" alt="Logo" />
        <p className="mt-3 text-white text-[14px] font-semibold">
          Deladem Inter school
        </p>
      </div>
      <div className="navigation">
        <ul className="flex flex-col gap-3 mt-3 text-white items-center justify-center">
          {" "}
          <div
            className={`item ${
              location.pathname === "/layout" ? "bg-[#509cdb]" : ""
            }`}
            onClick={() => handleClick("/layout")}
          >
            <Home className="w-[18px]" />
            <li className="text-white text-[14px] font-semibold">Dashboard</li>
          </div>
          <div
            className={`item ${
              location.pathname === "/layout/teachers" ? "bg-[#509cdb]" : ""
            }`}
            onMouseEnter={() =>
              dispatch({ type: "hover", payload: "teachers" })
            }
            onMouseLeave={() => dispatch({ type: "unhover" })}
            onClick={() => {
              dispatch({ type: "toggle", payload: "teachers" });
              handleClick("/layout/teachers");
            }}
          >
            <Home className="w-[18px]" />
            <li className="text-white text-[14px] font-semibold"> Teachers</li>
            {state.hoveredItem === "teachers" &&
              (state.expandedItem ? (
                <ChevronDown className="w-[18px] text-white ml-15" />
              ) : (
                <ChevronRight className="w-[18px] text-white ml-15" />
              ))}
          </div>
          {state.expandedItem === "teachers" && (
            <ul className="expanded">
              <div onClick={() => handleClick("/layout/allteachers")}>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>All teachers</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Add teachers</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Teachers details</li>
              </div>
            </ul>
          )}
          <div
            className={`item ${
              location.pathname === "/layout/students" ? "bg-[#509cdb]" : ""
            }`}
            onMouseEnter={() =>
              dispatch({ type: "hover", payload: "students" })
            }
            onMouseLeave={() => dispatch({ type: "unhover" })}
            onClick={() => {
              dispatch({ type: "toggle", payload: "students" });
              handleClick("/layout/students");
            }}
          >
            <GraduationCap />
            <li className="text-white text-[14px] font-semibold">
              Students/Classes
            </li>
            {state.hoveredItem === "students" &&
              (state.expandedItem ? (
                <ChevronDown className="w-[18px] text-white ml-15" />
              ) : (
                <ChevronRight className="w-[18px] text-white ml-15" />
              ))}
          </div>
          {state.expandedItem === "students" && (
            <ul className="expanded">
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>All student</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Admission form</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Student promotion</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Class</li>
              </div>
            </ul>
          )}
          <div
            className="item"
            onClick={() => dispatch({ type: "toggle", payload: "billing" })}
          >
            <Landmark className="w-[18px]" />
            <li className="text-white text-[14px] font-semibold"> Billing</li>
          </div>
          {state.expandedItem === "billing" && (
            <ul className="expanded">
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Student billing</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Parent billing</li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>School billing </li>
              </div>
              <div>
                <ChevronRight className="w-[18px] text-white ml-15" />
                <li>Friends billing</li>
              </div>
            </ul>
          )}
          <div className="item">
            <Settings className="w-[18px]" />
            <li className="text-white text-[14px] font-semibold">
              Settings and Profiles
            </li>
          </div>
          <div className="item">
            <FileChartColumn className="w-[18px]" />
            <li className="text-white text-[14px] font-semibold"> Exams</li>
          </div>
        </ul>
        <div className="flex justify-center items-center gap-8 mt-13">
          <Landmark className="w-[18px] text-white" />
          <p className="text-white text-[14px] font-semibold">Features</p>
          <span className="text-[14px] font-semibold bg-[#509cdb] text-black px-2 rounded-3xl">
            New
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
