// 'use client';
import { IconTrash, IconEdit } from "./icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  Card,
  Badge,
  Title
} from "@tremor/react";


function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const users: {
  id: string;
  name: string;
  email: string;
  github: string;
  status: string;
}[] = [
  { id: "1", name: "Carlos Ruiz", email: "cruiz@example.com", github: "cruiz-dev", status: 'Live' },
  { id: "2", name: "Elena Martínez", email: "elena.mtz@tech.io", github: "elenacodes", status: 'NOLive'  },
  { id: "3", name: "Julian Rossi", email: "jrossi@webmail.com", github: "jrossi-dev", status: 'Live'  },
  { id: "4", name: "Ana Sofía Vega", email: "avega@frontend.com", github: "sofi-vega", status: 'Live'  },
  { id: "5", name: "Mateo Chen", email: "mchen@corp.net", github: "mchen-stack", status: 'NOLive'  },
  { id: "6", name: "Lucía Fernández", email: "lfernandez@code.org", github: "lucia-fer", status: 'Live'  },
  { id: "7", name: "Diego Salazar", email: "dsalazar@startup.co", github: "dsalazar-git", status: 'Live'  },
  { id: "8", name: "Beatriz Soto", email: "bsoto@dev.com", github: "beasoto", status: 'NOLive'  },
  { id: "9", name: "Hugo Morales", email: "hmorales@backend.io", github: "hugo-mo", status: 'Live'  },
  { id: "10", name: "Valeria Ríos", email: "vrios@design.com", github: "valeria-rios-art", status: 'Live'  },
  { id: "11", name: "Omar Navarro", email: "onavarro@systems.net", github: "omar-nav", status: 'NOLive'  },
  { id: "12", name: "Isabel Torres", email: "itorres@data.com", github: "isa-torres", status: 'Live'  },
  { id: "13", name: "Ricardo Luna", email: "rluna@cloud.io", github: "richie-luna", status: 'Live'  },
  { id: "14", name: "Sara Méndez", email: "smendez@app.com", github: "sara-m", status: 'Live'  },
  { id: "15", name: "Tomás Ortega", email: "tortega@web.net", github: "tomas-ortega", status: 'Live'  }
];

export function ListOfUsers() {
  return (
    <>
      <Card>
        <Title>
          Usuarios:
          <Badge>{users.length}</Badge>
        </Title>
      </Card>
      <Table className="mt-8">
        <TableHead>
          <TableRow className="border-b border-tremor-border dark:border-dark-tremor-border">
            <TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
              Name
            </TableHeaderCell>
            <TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
              Email
            </TableHeaderCell>
            <TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
              Status
            </TableHeaderCell>
            <TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
              Github
            </TableHeaderCell>
            <TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
              Acciones
            </TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                {item.name}
              </TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>
                <span
                  className={classNames(
                    item.status === "Live"
                      ? "bg-emerald-100 text-emerald-800 ring-emerald-600/10 dark:bg-emerald-500/20 dark:text-emerald-500 dark:ring-emerald-400/20"
                      : "bg-orange-100 text-orange-800 ring-orange-600/10 dark:bg-orange-500/20 dark:text-orange-500 dark:ring-orange-400/20",
                    "inline-flex items-center rounded-tremor-small px-2 py-0.5 text-tremor-label font-medium ring-1 ring-inset"
                  )}
                >
                  {item.status}
                </span>
              </TableCell>
              <TableCell style={{display: 'flex', gap: '2px', alignItems: 'center'}}>
                <img src={`https://unavatar.io/github/${item.github}`} alt={item.name} style={{height: '24px', borderRadius: '50%'}}/>
                {item.github}
              </TableCell>
              <TableCell>
                <button type="button">
                  <IconEdit/>
                </button>
                <button type="button"><IconTrash/></button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
