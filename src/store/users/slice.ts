import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type userId = string;
export interface User {
  name: string;
  email: string;
  github: string;
  status: string;
}

export interface UserWithId extends User {
  id: userId;
}

const initialState: UserWithId[] = [
  {
    id: "1",
    name: "Carlos Ruiz",
    email: "cruiz@example.com",
    github: "cruiz-dev",
    status: "Live",
  },
  {
    id: "2",
    name: "Elena Martínez",
    email: "elena.mtz@tech.io",
    github: "elenacodes",
    status: "NOLive",
  },
  {
    id: "3",
    name: "Julian Rossi",
    email: "jrossi@webmail.com",
    github: "jrossi-dev",
    status: "Live",
  },
  {
    id: "4",
    name: "Ana Sofía Vega",
    email: "avega@frontend.com",
    github: "sofi-vega",
    status: "Live",
  },
  {
    id: "5",
    name: "Mateo Chen",
    email: "mchen@corp.net",
    github: "mchen-stack",
    status: "NOLive",
  },
  {
    id: "6",
    name: "Lucía Fernández",
    email: "lfernandez@code.org",
    github: "lucia-fer",
    status: "Live",
  },
  {
    id: "7",
    name: "Diego Salazar",
    email: "dsalazar@startup.co",
    github: "dsalazar-git",
    status: "Live",
  },
  {
    id: "8",
    name: "Beatriz Soto",
    email: "bsoto@dev.com",
    github: "beasoto",
    status: "NOLive",
  },
  {
    id: "9",
    name: "Hugo Morales",
    email: "hmorales@backend.io",
    github: "hugo-mo",
    status: "Live",
  },
  {
    id: "10",
    name: "Valeria Ríos",
    email: "vrios@design.com",
    github: "valeria-rios-art",
    status: "Live",
  },
  {
    id: "11",
    name: "Omar Navarro",
    email: "onavarro@systems.net",
    github: "omar-nav",
    status: "NOLive",
  },
  {
    id: "12",
    name: "Isabel Torres",
    email: "itorres@data.com",
    github: "isa-torres",
    status: "Live",
  },
  {
    id: "13",
    name: "Ricardo Luna",
    email: "rluna@cloud.io",
    github: "richie-luna",
    status: "Live",
  },
  {
    id: "14",
    name: "Sara Méndez",
    email: "smendez@app.com",
    github: "sara-m",
    status: "Live",
  },
  {
    id: "15",
    name: "Tomás Ortega",
    email: "tortega@web.net",
    github: "tomas-ortega",
    status: "Live",
  },
];
export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    deleteUserById: (state, action: PayloadAction<userId>) => {
      const id = action.payload;
      const filtrado = state.filter((user) => {return (user.id !== id);});
      return filtrado
      
    },
  },
});

export default usersSlice.reducer;
export const {deleteUserById} = usersSlice.actions
