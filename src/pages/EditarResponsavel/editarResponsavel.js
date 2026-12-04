import { useState, useEffect } from "react";
import {useParams, useLocation, useNavigate, Link} from "react-router-dom";

import api from "../../services/api";
import "./editarResponsavel.css";

export function EditarResponsavel() {

    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const responsavel = location.state?.responsavel;

    const [nome, setNome] = useState(responsavel?.nome || '');
    const [email, setEmail] = useState(responsavel?.email || '');
    const [telefone, setTelefone] = useState(responsavel?.telefone || '');
    const [cargo, setCargo] = useState(responsavel?.cargo || '');
    const [status, setStatus] = useState(responsavel?.status || '');
    const [departamento, setDepartamento] = useState(responsavel?.departamento || '');

    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    const [carregando, setCarregando] = useState(false);

    const obterHeader = () => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) return null;

        return {
            headers: {
                Authorization: `Bearer ${tokenLogin}`
            }
        };
    };

    useEffect(() => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) {
            alert("Sessão expirada. Faça login novamente.");
            navigate("/login");
        }

    }, [navigate]);

    const atualizarResponsavel = async (e) => {

        e.preventDefault();

        if (!nome || !email) {
            alert("Preencha os campos obrigatórios!");
            return;
        }

        if (senha && senha !== confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }

        try {

            const header = obterHeader();

            if (!header) {
                alert("Sessão expirada. Faça login novamente.");
                navigate("/login");
                return;
            }

            setCarregando(true);

            const dados = {

                nome,
                email,
                telefone: telefone || null,
                cargo: cargo || null,
                status: status || null,
                departamento: departamento || null

            };

            if (senha) {
                dados.senha = senha;
            }

            const resposta = await api.put(`/responsaveis/${id}`, dados, header);

            console.log("Sucesso:", resposta.data);

            alert( resposta.data.mensagem || "Responsável atualizado com sucesso!");

            navigate("/responsaveis");

        } catch (error) {

            console.error("Erro ao atualizar responsável:", error);

            alert( error.response?.data?.mensagem ||"Não foi possível atualizar o responsável." );

        } finally {

            setCarregando(false);

        }
    };

    if (!responsavel) {

        return (
            <section className="sectionEditarResponsavel">

                <header className="headerEditarResponsavel">
                    <h1>Editar Responsável</h1>
                    <p>Não foi possível carregar os dados do responsável.</p>
                </header>

                <div className="cardEditarResponsavel mensagemEditarResponsavel">
                    <p>Os dados não foram recebidos pela navegação.</p>

                    <Link to="/responsaveis" className="botaoVoltarEditarResponsavel">
                        Voltar para responsáveis
                    </Link>
                </div>

            </section>
        );
    }

    return (

        <section className="sectionEditarResponsavel">

            <header className="headerEditarResponsavel">
                <div>
                    <h1>Editar Responsável</h1>
                    <p>Atualize as informações do responsável cadastrado.</p>
                </div>
            </header>

            <div className="cardEditarResponsavel">

                <form onSubmit={atualizarResponsavel}>

                    <div className="grupoCamposEditarResponsavel">

                        <h2>Informações pessoais</h2>

                        <div className="gradeEditarResponsavel">

                            <div className="campoEditarResponsavel campoEditarResponsavelCompleto">
                                <label>Nome completo *</label>
                                <input
                                    type="text"
                                    placeholder="Informe o nome completo"
                                    value={nome}
                                    onChange={e => setNome(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="campoEditarResponsavel">
                                <label>E-mail *</label>
                                <input
                                    type="email"
                                    placeholder="Informe o e-mail"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="campoEditarResponsavel">
                                <label>Telefone</label>
                                <input
                                    type="text"
                                    placeholder="Informe o telefone"
                                    value={telefone}
                                    onChange={e => setTelefone(e.target.value)}
                                />
                            </div>

                        </div>

                    </div>

                    <div className="grupoCamposEditarResponsavel">

                        <h2>Informações profissionais</h2>

                        <div className="gradeEditarResponsavel">

                            <div className="campoEditarResponsavel">
                                <label>Cargo</label>
                                <select
                                    value={cargo}
                                    onChange={e => setCargo(e.target.value)}
                                >
                                    <option value="">Selecione um cargo</option>
                                    <option value="DEV_BACKEND">Desenvolvedor Backend</option>
                                    <option value="DEV_FRONTEND">Desenvolvedor Frontend</option>
                                    <option value="MANAGER">Gerente</option>
                                    <option value="QA">QA</option>
                                    <option value="OUTRO">Outro</option>
                                </select>
                            </div>

                            <div className="campoEditarResponsavel">
                                <label>Departamento</label>
                                <select
                                    value={departamento}
                                    onChange={e => setDepartamento(e.target.value)}
                                >
                                    <option value="">Selecione o departamento</option>
                                    <option value="TI">TI</option>
                                    <option value="FINANCEIRO">Financeiro</option>
                                    <option value="RH">Recursos Humanos</option>
                                    <option value="ADMINISTRATIVO">Administrativo</option>
                                    <option value="OUTRO">Outro</option>
                                </select>
                            </div>

                            <div className="campoEditarResponsavel">
                                <label>Status</label>
                                <select
                                    value={status}
                                    onChange={e => setStatus(e.target.value)}
                                >
                                    <option value="">Selecione o status</option>
                                    <option value="ATIVO">Ativo</option>
                                    <option value="INATIVO">Inativo</option>
                                </select>
                            </div>

                        </div>

                    </div>

                    <div className="grupoCamposEditarResponsavel grupoSenhaResponsavel">

                        <h2>Alterar senha</h2>

                        <p>
                            Preencha os campos abaixo somente se desejar
                            alterar a senha atual.
                        </p>

                        <div className="gradeEditarResponsavel">

                            <div className="campoEditarResponsavel">
                                <label>Nova senha</label>
                                <input
                                    type="password"
                                    placeholder="Informe a nova senha"
                                    value={senha}
                                    onChange={e => setSenha(e.target.value)}
                                />
                            </div>

                            <div className="campoEditarResponsavel">
                                <label>Confirmar nova senha</label>
                                <input
                                    type="password"
                                    placeholder="Confirme a nova senha"
                                    value={confirmarSenha}
                                    onChange={e => setConfirmarSenha(e.target.value)}
                                />
                            </div>

                        </div>

                    </div>

                    <div className="acoesEditarResponsavel">

                        <button
                            type="button"
                            className="botaoCancelarEditarResponsavel"
                            onClick={() => navigate("/responsaveis")}
                            disabled={carregando}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="botaoSalvarEditarResponsavel"
                            disabled={carregando}
                        >
                            {carregando ? "Salvando..." : "Salvar alterações"}
                        </button>

                    </div>

                </form>

            </div>

            <p className="legendaEditarResponsavel">
                * Campos obrigatórios
            </p>

        </section>
    );
}
