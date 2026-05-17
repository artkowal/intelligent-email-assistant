import { createTheme } from "@mui/material";
import { grey } from "@mui/material/colors";

const WHITE = "#fefaf2";
const PUREWHITE = "#ffffff";
const BLACK = "#232323";
const GOLD = "#b8a36d";
const SECONDARY = 'rgba(0, 0, 0, 0.6)'


const theme = createTheme({
    typography: {
        h1: {
            fontSize: 30,
        },
        h2: {
            fontSize: 28,
        },
        h3: {
            fontSize: 26,
        },
        h4: {
            fontSize: 22,
        },
        h5: {
            fontSize: 18,
        },
        h6: {
            fontSize: 14,
        },
        caption: {
            fontSize: 20,
        },
        subtitle1: {
            fontSize: 12
        },
        subtitle2: {
            fontSize: 10
        },
        fontFamily: 'Montserrat'
    },
    palette: {
        mode: "light",
        text: {
            primary: BLACK,
            silver: grey[50],
            grey: grey[400],
            gold: GOLD,
            white: WHITE
        },
        background: {
            white: WHITE,
            pureWhite: PUREWHITE,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    backgroundColor: BLACK,
                    color: WHITE,
                    padding: "10px 20px",
                },
            },
        },
        //     MuiAppBar: {
        //         styleOverrides: {
        //             root: {
        //             },
        //         },
        //     },
        //     MuiDrawer: {
        //         styleOverrides: {
        //             paper: {
        //                 backgroundColor: ACCENT,
        //             },
        //         },
        //     },
        //     MuiFormHelperText: {
        //         styleOverrides: {
        //             root: {
        //                 fontSize: 12
        //             },
        //         },
        //     },
        //     MuiCard: {
        //         styleOverrides: {
        //             root: {
        //                 "&:hover, &:not(:hover)": {
        //                     transition: "box-shadow 0.3s ease-in-out, transform 0.3s ease-in-out"
        //                 },
        //                 "&:hover": {
        //                     boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        //                     cursor: "pointer"
        //                 }
        //             },
        //         },
        //     },
        //     MuiInputBase: {
        //         styleOverrides: {
        //             input: {
        //                 '&:-webkit-autofill': {
        //                     WebkitBoxShadow: '0 0 0 1000px transparent inset',
        //                     WebkitTextFillColor: 'black',
        //                     transition: 'background-color 5000s ease-in-out 0s',
        //                 },
        //             },
        //         },
        //     },
        //     MuiCheckbox: {
        //         styleOverrides: {
        //             root: {
        //                 '&.Mui-checked': {
        //                     color: GOLD
        //                 },
        //             },
        // },
        // },
    },
});

export default theme;
