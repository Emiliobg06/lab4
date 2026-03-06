import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Table,Button,Container,FormGroup,Modal,ModalHeader,ModalBody,ModalFooter } from "reactstrap";
const data = [
    { id: 1, nombre: "El Profe", empresa: "Accenture", EID: "el.profe", rol: "Project Manager", ciudad: "Monterrey" },
    { id: 2, nombre: "Emilio Barragán", empresa: "Accenture", EID: "emilio.barragan", rol: "Developer", ciudad: "Mérida" },
    { id: 3, nombre: "Emmy Godoy", empresa: "Accenture", EID: "emmy.godoy", rol: "Scrum Master", ciudad: "Monterrey"},
    { id: 4, nombre: "Ivan Argueta", empresa: "Accenture", EID: "ivan.argueta", rol: "Project Owner", ciudad: "Ciudad de México" },
    { id: 5, nombre: "Ricardo Bazán", empresa: "Accenture", EID: "ricardo.bazan", rol: "Developer", ciudad: "Guadalajara" },
    { id: 6, nombre: "Oliver Torres", empresa: "Accenture", EID: "oliver.torres", rol: "Developer", ciudad: "Veracruz" },
    { id: 7, nombre: "Luis Cantú", empresa: "Accenture", EID: "luis.cantu", rol: "Developer", ciudad: "Saltillo" },
    { id: 8, nombre: "José Mauricio", empresa: "Accenture", EID: "jose.mauricio", rol: "Developer", ciudad: "La Paz" },
    { id: 9, nombre: "Marco Ramos", empresa: "Accenture", EID: "marco.ramos", rol: "Developer", ciudad: "Torreón" },
];

class Accenture extends React.Component {
    state = {
        data: data,
        modalActualizar: false,
        modalInsertar: false,
        form: {
            id: "",
            nombre: "",
            empresa: "",
        },
    };
    mostrarModalActualizar = (dato) => {
        this.setState({
            form: dato,
            modalActualizar: true,
        });
    };
    cerrarModalActualizar = () => {
        this.setState({ modalActualizar: false });
    };
    mostrarModalInsertar = () => {
        this.setState({
            modalInsertar: true,
        });
    };
    cerrarModalInsertar = () => {
        this.setState({ modalInsertar: false });
    };

    editar = (dato) => {
        var contador = 0;
        var arreglo = this.state.data;
        arreglo.map((registro) => {
            if (dato.id === registro.id) {
                arreglo[contador].nombre = dato.nombre;
                arreglo[contador].empresa = dato.empresa;
            }
            contador++;
        });
        this.setState({ data: arreglo, modalActualizar: false });
    };
    eliminar = (dato) => {
        var opcion = window.confirm("Estás Seguro que deseas Eliminar el elemento " + dato.id);
        if (opcion === true) {
            var contador = 0;
            var arreglo = this.state.data;
            arreglo.map((registro) => {
                if (dato.id === registro.id) {
                    arreglo.splice(contador, 1);
                }
                contador++;
            });
            this.setState({ data: arreglo, modalActualizar: false });
        }
    };
    insertar = () => {
        var valorNuevo = { ...this.state.form };
        valorNuevo.id = this.state.data.length + 1;
        var lista = this.state.data;
        lista.push(valorNuevo);
        this.setState({ modalInsertar: false, data: lista });
    }
    handleChange = (e) => {
        this.setState({
            form: {
                ...this.state.form,
                [e.target.name]: e.target.value,
            },
        });
    };

    render() {
        return (
            <>
                <Container>
                    <br />
                    <Button color="success" onClick={() => this.mostrarModalInsertar()}>Crear</Button>
                    <br />
                    <br />
                    <Table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Empresa</th>
                                <th>EID</th>
                                <th>Rol</th>
                                <th>Ciudad</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.data.map((dato) => (
                                <tr key={dato.id}>
                                    <td>{dato.id}</td>
                                    <td>{dato.nombre}</td>
                                    <td>{dato.empresa}</td>
                                    <td>{dato.EID}</td>
                                    <td>{dato.rol}</td>
                                    <td>{dato.ciudad}</td>
                                    <td>
                                        <Button color="primary" onClick={() => this.mostrarModalActualizar(dato)} >Editar
                                        </Button>{" "}
                                        <Button color="danger" onClick={() => this.eliminar(dato)}>Eliminar</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Container>
                <Modal isOpen={this.state.modalActualizar}>
                    <ModalHeader>
                        <div><h3>Editar Registro</h3></div>
                    </ModalHeader>
                    <ModalBody>
                        <FormGroup>
                            <label> Id:</label>
                            <input className="form-control" readOnly type="text" value={this.state.form.id} />
                        </FormGroup>
                        <FormGroup>
                            <label>Nombre:</label>
                            <input className="form-control" name="nombre" type="text"
                                onChange={this.handleChange} value={this.state.form.nombre} />
                        </FormGroup>
                        <FormGroup>
                            <label>Empresa:</label>
                            <input className="form-control" name="empresa" type="text"
                                onChange={this.handleChange} value={this.state.form.empresa} />
                        </FormGroup>
                        <FormGroup>
                            <label>EID:</label>
                            <input className="form-control" name="EID" type="text"
                                onChange={this.handleChange} value={this.state.form.EID} />
                        </FormGroup>
                        <FormGroup>
                            <label>Rol:</label>
                            <input className="form-control" name="rol" type="text"
                                onChange={this.handleChange} value={this.state.form.rol} />
                        </FormGroup>
                        <FormGroup>
                            <label>Ciudad:</label>
                            <input className="form-control" name="ciudad" type="text"
                                onChange={this.handleChange} value={this.state.form.ciudad} />
                        </FormGroup>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onClick={() => this.editar(this.state.form)} >
                            Editar</Button>
                        <Button color="danger" onClick={() => this.cerrarModalActualizar()} >
                            Cancelar</Button>
                    </ModalFooter>
                </Modal>
                <Modal isOpen={this.state.modalInsertar}>
                    <ModalHeader>
                        <div><h3>Insertar nombre</h3></div>
                    </ModalHeader>
                    <ModalBody>
                        <FormGroup>
                            <label>Id: </label>
                            <input className="form-control" readOnly type="text" value={this.state.data.length + 1} />
                        </FormGroup>
                        <FormGroup>
                            <label>Nombre: </label>
                            <input className="form-control" name="nombre" type="text" onChange={this.handleChange} />
                        </FormGroup>
                        <FormGroup>
                            <label>Empresa: </label>
                            <input className="form-control" name="empresa" type="text" onChange={this.handleChange}
                            />
                        </FormGroup>
                        <FormGroup>
                            <label>EID: </label>
                            <input className="form-control" name="EID" type="text" onChange={this.handleChange}
                            />
                        </FormGroup>
                        <FormGroup>
                            <label>Rol: </label>
                            <input className="form-control" name="rol" type="text" onChange={this.handleChange}
                            />
                        </FormGroup>
                        <FormGroup>
                            <label>Ciudad: </label>
                            <input className="form-control" name="ciudad" type="text" onChange={this.handleChange}
                            />
                        </FormGroup>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onClick={() => this.insertar()} >Insertar </Button>
                        <Button className="btn btn-danger" onClick={() => this.cerrarModalInsertar()}
                        >Cancelar</Button>
                    </ModalFooter>
                </Modal>
            </>
        );
    }
}
export default Accenture;