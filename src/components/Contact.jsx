import { useContext } from 'react';
import { makeStyles } from "@mui/styles";
import { Box, Typography, Link } from '@mui/material';
import Stack from '@mui/material/Stack';
import TechCards from './TechCards';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { langContext } from "./context/langContext";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const Contact = ({ id, title, ref }) => {
    const LANGUAGE = useContext(langContext);
    const CLASSES = useStyles();
    const theme = useTheme();
    const isXS = useMediaQuery(theme.breakpoints.up('xs'));
    const TECHNOLOGIES = ['html5', 'js', 'react', 'material-ui'];
    const iconSize = 22;
    const PHONE = import.meta.env.VITE_WA_PHONE ?? "";
    const EMAIL = import.meta.env.VITE_EMAIL ?? "";
    const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL ?? "";
    const GITHUB_URL = import.meta.env.VITE_GITHUB_URL ?? "";
    const LINKEDIN_LABEL = LINKEDIN_URL.replace(/^https?:\/\/(www\.)?linkedin\.com\//, '');
    const GITHUB_LABEL = GITHUB_URL.replace(/^https?:\/\/(www\.)?github\.com\//, '');
    return (
        <div id={id} ref={ref} className={CLASSES.section}>
            <Typography className={CLASSES.title} variant={isXS ? "h3" : "h2"}>{title}</Typography>
            <Stack direction="column" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: "flex-start", padding: isXS ? '10px 0px' : '20px 0px' }}>
                <Stack direction="row" spacing={2} className={CLASSES.stackContact}>
                    <EmailIcon sx={{ color: 'var(--main-red)' }}></EmailIcon>
                    <Typography variant="h7">Email</Typography>
                    <Link className={CLASSES.link} href={`mailto:${EMAIL}`}>{EMAIL}</Link>
                </Stack>
                <Stack direction="row" spacing={2} className={CLASSES.stackContact}>
                    <WhatsAppIcon sx={{ color: 'var(--main-red)' }}></WhatsAppIcon>
                    <Typography variant="h9">Whatsapp</Typography>
                    <Link className={CLASSES.link} href={`https://wa.me/${PHONE.replace(/\s/g, "")}`} target="_blank">{PHONE}</Link>
                </Stack>
                <Stack direction="row" spacing={2} className={CLASSES.stackContact}>
                    <LinkedInIcon sx={{ color: 'var(--main-red)' }}></LinkedInIcon>
                    <Typography variant="h7">LinkedIn</Typography>
                    <Link className={CLASSES.link} href={LINKEDIN_URL} target="_blank">{LINKEDIN_LABEL}</Link>
                </Stack>
                <Stack direction="row" spacing={2} className={CLASSES.stackContact}>
                    <GitHubIcon sx={{ color: 'var(--main-red)' }}></GitHubIcon>
                    <Typography variant="h7">GitHub</Typography>
                    <Link className={CLASSES.link} href={GITHUB_URL} target="_blank">{GITHUB_LABEL}</Link>
                </Stack>
            </Stack>
            <Typography variant="h5">{LANGUAGE.messages["contact.content1"]}:</Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: "flex-start", margin: '20px 0px' }}>
                {TECHNOLOGIES.map((tech, index) => (
                    <TechCards key={index} tech={tech} size={iconSize}></TechCards>
                ))}
            </Stack>
        </div >
    );
}

const useStyles = makeStyles(() => ({
    section: {
        maxWidth: '100%',
        minHeight: "100vh",
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
    },
    title: {
        color: 'var(--main-red)',
        paddingTop: '160px',
    },
    stackContact: {
        padding: '32px 0px'
    },
    link: {
        '&:link, &:visited, &:hover, &:active': {
            color: 'var(--main-red)',
            textDecorationColor: 'var(--main-red)'
        },
    },
}));

export default Contact;