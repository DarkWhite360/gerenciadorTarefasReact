
import './index.css';

export function Perfil({ onLogout }) {

    const dadosUsuario = localStorage.getItem('usuario');

    const usuario = dadosUsuario
        ? JSON.parse(dadosUsuario)
        : null;

    const handleLogout = () => {
        onLogout();
        alert("Você saiu da sua conta!!");
    };

    const formatarValor = (valor) => {

        if (!valor) return "Não informado";

        const valores = {
            DEV_BACKEND: "Desenvolvedor Backend",
            DEV_FRONTEND: "Desenvolvedor Frontend",
            MANAGER: "Gerente",
            QA: "QA",
            OUTRO: "Outro",
            ATIVO: "Ativo",
            INATIVO: "Inativo",
            TI: "TI",
            FINANCEIRO: "Financeiro",
            RH: "Recursos Humanos",
            ADMINISTRATIVO: "Administrativo"
        };

        return valores[valor] || valor;
    };

    return (

        <section className="sectionPerfil">

            <header className="headerPerfil">
                <div>
                    <h1>Meu Perfil</h1>
                    <p>Visualize as informações da sua conta.</p>
                </div>
            </header>

            {usuario ? (

                <div className="cardPerfil">

                    <div className="cabecalhoCardPerfil">

                        <div className="avatarPerfil">
                            {usuario.nome?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div className="identificacaoPerfil">
                            <h2>{usuario.nome}</h2>
                            <p>ID: #{usuario.id}</p>
                        </div>

                        <span className={`badgeStatusPerfil ${usuario.status === "ATIVO"
                                ? "statusAtivoPerfil"
                                : usuario.status === "INATIVO"
                                    ? "statusInativoPerfil"
                                    : ""
                            }`}>
                            {formatarValor(usuario.status)}
                        </span>

                    </div>

                    <div className="secaoInformacoesPerfil">

                        <h3>Informações pessoais</h3>

                        <div className="gradeInformacoesPerfil">

                            <div className="campoPerfil">
                                <span>Nome completo</span>
                                <p>{usuario.nome}</p>
                            </div>

                            <div className="campoPerfil">
                                <span>E-mail</span>
                                <p>{usuario.email}</p>
                            </div>

                            <div className="campoPerfil">
                                <span>Telefone</span>
                                <p>{usuario.telefone || "Não informado"}</p>
                            </div>

                        </div>

                    </div>

                    <div className="secaoInformacoesPerfil">

                        <h3>Informações profissionais</h3>

                        <div className="gradeInformacoesPerfil">

                            <div className="campoPerfil">
                                <span>Cargo</span>
                                <p>{formatarValor(usuario.cargo)}</p>
                            </div>

                            <div className="campoPerfil">
                                <span>Departamento</span>
                                <p>{formatarValor(usuario.departamento)}</p>
                            </div>

                            <div className="campoPerfil">
                                <span>Status da conta</span>
                                <p>{formatarValor(usuario.status)}</p>
                            </div>

                        </div>

                    </div>

                    <div className="acoesPerfil">

                        <button
                            className="botaoSairPerfil"
                            onClick={handleLogout}
                        >
                            Sair da conta
                        </button>

                    </div>

                </div>

            ) : (

                <div className="cardPerfil mensagemPerfil">
                    <p>Não foi possível carregar os dados do usuário.</p>
                </div>

            )}

        </section>
    );
}
