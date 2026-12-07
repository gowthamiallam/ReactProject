
import './EmployeeForm.css';
import { useRef } from "react";
function EmployeeForm(props) {

  // TYPESCRIPT OR JAVASCRIPTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT
  // const submit = () => {

  //   const employee = {
  //     id: 1,
  //     name: "John",
  //     department: "IT",
  //     salary: 50000
  //   };

  //   props.onAddEmployee(employee);
  // };

  const formRef = useRef(null);
  //We can write the function in both ways like normal function as well as call back function
  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const employee = Object.fromEntries(formData.entries());
    console.log("Employee Details:", employee);
  }

  // (or)
  // const submit = () => {
  //   console.log("test");
  // };


  function submitForm(event){
     event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const employee = Object.fromEntries(formData.entries());

    console.log("Employee Details on submit form new function:", employee);

    const addEmployeeObj = {
      name: employee.firstName + " " + employee.lastName,
      dob: employee.dateOfBirth,
      gender: employee.gender,
    };

    console.log(addEmployeeObj);

    props.onAddEmployee(addEmployeeObj);

    // Reset form
    formRef.current.reset();
  }
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const employee = Object.fromEntries(formData.entries());

    console.log("Employee Details:", employee);

    const addEmployeeObj = {
      name: employee.firstName + " " + employee.lastName,
      dob: employee.dateOfBirth,
      gender: employee.gender,
    };

    console.log(addEmployeeObj);

    props.onAddEmployee(addEmployeeObj);

    // Reset form
    formRef.current.reset();
  };

  const handleReset = () => {
    setEmployee({
      name: "",
      dob: "",
      gender: "",
    });
  };

  // const [formData, setFormData] = useState({
  //   name: "",
  //   dob: "",
  //   gender: "",
  // });

  // const handleSubmit = (e) => {
  //   const { name, value } = e.target;

  //   setFormData((prevData) => ({
  //     ...prevData,
  //     [name]: value
  //   }));
  // };















  // HTML CODESSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS


  return (
    <form ref={formRef} onSubmit={submitForm}>

      <section className="form-section">
        <h2>1. Personal Information</h2>

        <div className="form-grid">

          <div>
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
            />
          </div>

          <div>
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
            />
          </div>

          <div>
            <label>Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
            />
          </div>

          <div>
            <label>Gender</label>
            <select name="gender">
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

        </div>
      </section>

      {/* <section className="form-section">
        <h2>2. Contact Information</h2>

        <div className="form-grid">

          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
            />
          </div>

          <div>
            <label>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Phone Number"
            />
          </div>

          <div>
            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Address"
            />
          </div>

          <div>
            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="City"
            />
          </div>

        </div>
      </section> */}

      <div className="form-actions">
        <button type="reset" className="reset-btn">
          Reset
        </button>

        <button type="submit" className="save-btn">
          Save Employee
        </button>
      </div>

    </form>
  );
}

export default EmployeeForm;
