import { Box, Button, Container, Fade, Typography, useMediaQuery } from '@mui/material'
import React from 'react'
import theme from '../theme/theme'
import { Link } from 'react-router-dom'

function NotFoundPage() {
    const isMdDown = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Fade in={true} timeout={2000}>
            <Container
                maxWidth={false}
                disableGutters
                sx={{
                    backgroundColor: theme.palette.background.default,
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Box
                    sx={{
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: isMdDown ? 3 : 6,
                    }}
                >
                    <Typography
                        variant="h1"
                        component="div"
                        sx={{
                            fontSize: isMdDown ? '6rem' : '10rem',
                            lineHeight: 1,
                            fontWeight: 700,
                            color: theme.palette.text.primary,
                            mb: 2,
                        }}
                    >
                        :(
                    </Typography>
                    <Typography
                        variant={isMdDown ? 'h2' : 'h1'}
                        component="h1"
                        gutterBottom
                        sx={{
                            color: theme.palette.text.primary,
                        }}
                    >
                        Nie znaleziono
                    </Typography>
                    <Link to="/" underline="none">
                        <Button
                            variant="contained"
                            color="primary"
                        >
                            Wróć
                        </Button>
                    </Link>
                </Box>
            </Container>
        </Fade>
    )
}

export default NotFoundPage
