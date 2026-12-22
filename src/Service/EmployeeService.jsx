import axios from "axios";

const EMPLOYEE_S_API_BASE_URL ="https://employee-management-backend-production-a2cbda8a.up.railway.app/employees";


class EmployeeService {

    saveEmployee(employee) {
        return axios.post(EMPLOYEE_S_API_BASE_URL, employee);
    }

    getAllEmployees() {
        return axios.get(EMPLOYEE_S_API_BASE_URL);
    }

    getEmployeeById(id) {
        return axios.get(`${EMPLOYEE_S_API_BASE_URL}/${id}`);
    }

    deleteEmployee(id) {
        return axios.delete(`${EMPLOYEE_S_API_BASE_URL}/${id}`);
    }

    updateEmployee(employee, id) {
        return axios.put(`${EMPLOYEE_S_API_BASE_URL}/${id}`, employee);
    }
}

export default new EmployeeService();
