import Chip from '@mui/material/Chip';
import JavascriptOriginal from "react-devicons/javascript/original";
import Css3Original from "react-devicons/css3/original";
import Html5Original from "react-devicons/html5/original";
import ReactOriginal from "react-devicons/react/original";
import BootstrapOriginal from "react-devicons/bootstrap/original";
import MaterialuiOriginal from "react-devicons/materialui/original";
import NodejsOriginal from "react-devicons/nodejs/original";
import PhpOriginal from "react-devicons/php/original";
import GraphqlPlain from "react-devicons/graphql/plain";
import FirebasePlain from "react-devicons/firebase/plain";
import VscodeOriginal from "react-devicons/vscode/original";
import NestjsOriginal from "react-devicons/nestjs/original";
import LinuxOriginal from "react-devicons/linux/original";
import AzureOriginal from "react-devicons/azure/original";
import DockerOriginal from "react-devicons/docker/original";
import KubernetesPlain from "react-devicons/kubernetes/plain";
import TerraformOriginal from "react-devicons/terraform/original";
import AmazonwebservicesOriginalWordmarkIcon from "react-devicons/amazonwebservices/original-wordmark";
import CplusplusOriginal from "react-devicons/cplusplus/original";
import DotnetcoreOriginal from "react-devicons/dotnetcore/original";
import GitOriginal from "react-devicons/git/original";
import GithubOriginal from "react-devicons/github/original";
import GithubactionsOriginal from "react-devicons/githubactions/original";
import MysqlOriginal from "react-devicons/mysql/original";
import PostgresqlOriginal from "react-devicons/postgresql/original";
import MicrosoftsqlserverPlain from "react-devicons/microsoftsqlserver/plain";
import JqueryOriginal from "react-devicons/jquery/original";
import TypescriptOriginal from "react-devicons/typescript/original";
import NextjsOriginal from "react-devicons/nextjs/original";
import PrismaOriginal from "react-devicons/prisma/original";
import NginxOriginal from "react-devicons/nginx/original";
import NixosOriginal from "react-devicons/nixos/original";
import GooglecloudOriginal from "react-devicons/googlecloud/original";
import JestPlain from "react-devicons/jest/plain";
import CsharpOriginal from "react-devicons/csharp/original";
import SQL from '/img/sql.svg'
import SupabaseOriginal from 'react-devicons/supabase/original';
import TailwindCssOriginal from 'react-devicons/tailwindcss/original';
import ExpressjsOriginal from 'react-devicons/express/original'

// Entries without an Icon render a text-only chip.
const TECH = {
    'react': { Icon: ReactOriginal, label: 'REACT' },
    'js': { Icon: JavascriptOriginal, label: 'JAVASCRIPT' },
    'ts': { Icon: TypescriptOriginal, label: 'TYPESCRIPT' },
    'css3': { Icon: Css3Original, label: 'CSS3' },
    'html5': { Icon: Html5Original, label: 'HTML5' },
    'php': { Icon: PhpOriginal, label: 'PHP' },
    'c++': { Icon: CplusplusOriginal, label: 'C++' },
    'c#': { Icon: CsharpOriginal, label: 'C#' },
    'bootstrap': { Icon: BootstrapOriginal, label: 'BOOTSTRAP' },
    'material-ui': { Icon: MaterialuiOriginal, label: 'MATERIAL UI' },
    'tailwind': { Icon: TailwindCssOriginal, label: 'TAILWIND CSS' },
    'jquery': { Icon: JqueryOriginal, label: 'JQUERY' },
    'nodejs': { Icon: NodejsOriginal, label: 'NODE.JS' },
    'express': { Icon: ExpressjsOriginal, label: 'EXPRESS.JS' },
    'nextjs': { Icon: NextjsOriginal, label: 'NEXT.JS' },
    'nestjs': { Icon: NestjsOriginal, label: 'NEST.JS' },
    'prisma': { Icon: PrismaOriginal, label: 'PRISMA' },
    'graphql': { Icon: GraphqlPlain, label: 'GRAPHQL' },
    'firebase': { Icon: FirebasePlain, label: 'FIREBASE' },
    'supabase': { Icon: SupabaseOriginal, label: 'SUPABASE' },
    'sql': { img: SQL, label: 'SQL' },
    'sqlserver': { Icon: MicrosoftsqlserverPlain, label: 'SQL SERVER' },
    'mysql': { Icon: MysqlOriginal, label: 'MYSQL' },
    'postgresql': { Icon: PostgresqlOriginal, label: 'POSTGRESQL' },
    'azure': { Icon: AzureOriginal, label: 'AZURE' },
    'aws': { Icon: AmazonwebservicesOriginalWordmarkIcon, label: 'AWS' },
    'gcloud': { Icon: GooglecloudOriginal, label: 'GOOGLE CLOUD' },
    'linux': { Icon: LinuxOriginal, label: 'LINUX' },
    'nixos': { Icon: NixosOriginal, label: 'NIXOS' },
    'docker': { Icon: DockerOriginal, label: 'DOCKER' },
    'kubernetes': { Icon: KubernetesPlain, label: 'KUBERNETES' },
    'terraform': { Icon: TerraformOriginal, label: 'TERRAFORM' },
    'nginx': { Icon: NginxOriginal, label: 'NGINX' },
    'git': { Icon: GitOriginal, label: 'GIT' },
    'github': { Icon: GithubOriginal, label: 'GITHUB' },
    'githubactions': { Icon: GithubactionsOriginal, label: 'GITHUB ACTIONS' },
    'vscode': { Icon: VscodeOriginal, label: 'VS CODE' },
    'jest': { Icon: JestPlain, label: 'JEST' },
    '.net': { Icon: DotnetcoreOriginal, label: '.NET' },
    '2fa': { label: '2FA' },
    'rbac': { label: 'RBAC' },
    'auth': { label: 'AUTH FLOWS' },
    'audit': { label: 'AUDIT LOGGING' },
};

const TechCards = ({ tech, size = 20 }) => {
    const entry = TECH[tech];
    const label = entry?.label ?? tech.toUpperCase();
    const icon = entry?.img
        ? <img src={entry.img} alt={label} style={{ width: `${size}px`, height: 'auto' }} />
        : entry?.Icon
            ? <entry.Icon size={size} />
            : null;
    return (
        <Chip sx={{ backgroundColor: 'var(--main-gray)', color: 'var(--main-white)', fontSize: '9px', borderRadius: 0 }} icon={icon} label={label} />
    );
};

export default TechCards;
