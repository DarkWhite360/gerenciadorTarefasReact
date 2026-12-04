
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./cadastrarResponsavel.css";

export function CadastrarResponsavel() {

    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [telefone, setTelefone] = useState('');
    const [cargo, setCargo] = useState('');
    const [status, setStatus] = useState('');
    const [departamento, setDepartamento] = useState('');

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

    const cadastrarResponsavel = async (e) => {

        e.preventDefault();

        if (!nome || !email || !senha) {
            alert("Preencha os campos obrigatórios!");
            return;
        }

        if (senha !== confirmarSenha) {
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

            const resposta = await api.post("/responsaveis", {

                nome,
                email,
                senha,
                telefone: telefone || null,
                cargo: cargo || null,
                status: status || null,
                departamento: departamento || null

            }, header);

            console.log("Sucesso:", resposta.data);

            alert(resposta.data.mensagem || "Responsável cadastrado com sucesso!");

            setNome('');
            setEmail('');
            setSenha('');
            setConfirmarSenha('');
            setTelefone('');
            setCargo('');
            setStatus('');
            setDepartamento('');

            navigate("/responsaveis");

        } catch (error) {

            console.error("Erro ao cadastrar responsável:", error);

            alert(error.response?.data?.mensagem || "Não foi possível cadastrar o responsável.");

        } finally {

            setCarregando(false);

        }
    };

    return (

        <section className="sectionCadastrarResponsavel">

            <header className="headerCadastrarResponsavel">
                <div>
                    <h1>Novo Responsável</h1>
                    <p>Preencha os dados para cadastrar um novo responsável.</p>
                </div>
            </header>

            <div className="cardCadastrarResponsavel">

                <form onSubmit={cadastrarResponsavel}>

                    <div className="grupoCamposResponsavel">

                        <h2>Informações pessoais</h2>

                        <div className="gradeFormularioResponsavel">

                            <div className="campoResponsavel campoResponsavelCompleto">
                                <label>Nome completo *</label>
                                <input
                                    type="text"
                                    placeholder="Informe o nome completo"
                                    value={nome}
                                    onChange={e => setNome(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="campoResponsavel">
                                <label>E-mail *</label>
                                <input
                                    type="email"
                                    placeholder="Informe o e-mail"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="campoResponsavel">
                                <label>Telefone</label>
                                <input
                                    type="text"
                                    placeholder="Informe o telefone"
                                    value={telefone}
                                    onChange={e => setTelefone(e.target.value)}
                                />
                            </div>

                            <div className="campoResponsavel">
                                <label>Senha *</label>
                                <input
                                    type="password"
                                    placeholder="Informe a senha"
                                    value={senha}
                                    onChange={e => setSenha(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="campoResponsavel">
                                <label>Confirmar senha *</label>
                                <input
                                    type="password"
                                    placeholder="Confirme a senha"
                                    value={confirmarSenha}
                                    onChange={e => setConfirmarSenha(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                    </div>

                    <div className="grupoCamposResponsavel">

                        <h2>Informações profissionais</h2>

                        <div className="gradeFormularioResponsavel">

                            <div className="campoResponsavel">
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

                            <div className="campoResponsavel">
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

                            <div className="campoResponsavel">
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

                    <div className="acoesCadastrarResponsavel">

                        <button
                            type="button"
                            className="botaoCancelarResponsavel"
                            onClick={() => navigate("/responsaveis")}
                            disabled={carregando}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="botaoSalvarResponsavel"
                            disabled={carregando}
                        >
                            {carregando ? "Salvando..." : "Cadastrar responsável"}
                        </button>

                    </div>

                </form>

            </div>

            <p className="legendaCamposResponsavel">
                * Campos obrigatórios
            </p>

        </section>
    );
}
