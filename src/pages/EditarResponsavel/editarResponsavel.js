
import { useState, useEffect } from "react";
import {
    useParams,
    useLocation,
    useNavigate,
    Link
} from "react-router-dom";

import api from "../../services/api";
import "./editarResponsavel.css";

export function EditarResponsavel() {

    const { id } = useParams();

    const location = useLocation();

    const navigate = useNavigate();

    // Recupera os dados enviados pela listagem
    const responsavel = location.state?.responsavel;

    // Estados dos campos
    const [nome, setNome] = useState(responsavel?.nome || '');
    const [email, setEmail] = useState(responsavel?.email || '');
    const [telefone, setTelefone] = useState(responsavel?.telefone || '');
    const [cargo, setCargo] = useState(responsavel?.cargo || '');
    const [status, setStatus] = useState(responsavel?.status || '');
    const [departamento, setDepartamento] = useState(
        responsavel?.departamento || ''
    );

    // Senha opcional para alteração
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    const [carregando, setCarregando] = useState(false);

    // Configuração do cabeçalho de autenticação
    const obterHeader = () => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) return null;

        return {
            headers: {
                Authorization: `Bearer ${tokenLogin}`
            }
        };
    };

    // Validação do token
    useEffect(() => {

        const tokenLogin = localStorage.getItem('token');

        if (!tokenLogin) {
            alert("Sessão expirada. Faça login novamente.");
            navigate("/login");
        }

    }, [navigate]);

    // Método para atualizar responsável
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

            // Só envia a senha se o usuário desejar alterá-la
            if (senha) {
                dados.senha = senha;
            }

            const resposta = await api.put(
                `/responsaveis/${id}`,
                dados,
                header
            );

            console.log("Sucesso:", resposta.data);

            alert(
                resposta.data.mensagem ||
                "Responsável atualizado com sucesso!"
            );

            navigate("/responsaveis");

        } catch (error) {

            console.error("Erro ao atualizar responsável:", error);

            alert(
                error.response?.data?.mensagem ||
                "Não foi possível atualizar o responsável."
            );

        } finally {

            setCarregando(false);

        }
    };

    // Verifica se os dados foram recebidos
    if (!responsavel) {

        return (

            <section>

                <h1>Editar Responsável</h1>

                <p>Não foi possível carregar os dados do responsável.</p>

                <Link to="/responsaveis">
                    Voltar para responsáveis
                </Link>

            </section>

        );
    }

    return (

        <section className="sectionEditarResponsavel">

            <header>
                <h1>Editar Responsável</h1>
            </header>

            <div>

                <form onSubmit={atualizarResponsavel}>

                    <label>Nome:</label>

                    <input
                        type="text"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        required
                    />

                    <label>E-mail:</label>

                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />

                    <label>Telefone:</label>

                    <input
                        type="text"
                        value={telefone}
                        onChange={e => setTelefone(e.target.value)}
                    />

                    <label>Cargo:</label>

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

                    <label>Status:</label>

                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                    >
                        <option value="">Selecione o status</option>
                        <option value="ATIVO">Ativo</option>
                        <option value="INATIVO">Inativo</option>
                    </select>

                    <label>Departamento:</label>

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

                    <h3>Alterar senha</h3>

                    <p>
                        Deixe os campos abaixo vazios caso não queira
                        alterar a senha atual.
                    </p>

                    <label>Nova senha:</label>

                    <input
                        type="password"
                        value={senha}
                        onChange={e => setSenha(e.target.value)}
                    />

                    <label>Confirmar nova senha:</label>

                    <input
                        type="password"
                        value={confirmarSenha}
                        onChange={e => setConfirmarSenha(e.target.value)}
                    />

                    <button
                        type="submit"
                        disabled={carregando}
                    >
                        {carregando ? "Salvando..." : "Salvar alterações"}
                    </button>

                </form>

            </div>

            <Link to="/responsaveis">
                Voltar
            </Link>

        </section>
    );
}
