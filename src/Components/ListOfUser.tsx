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
  Title,
} from "@tremor/react";
import { useAppDispatch, useAppSelector } from "../hooks/store";
import { deleteUserById, type userId } from "../store/users/slice";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function ListOfUsers() {
  const dispatch = useAppDispatch();

  const deleteHandler = (id: userId) => {
    dispatch(deleteUserById(id));
  };
  const users = useAppSelector((state) => state.users);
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
              <TableCell
                style={{ display: "flex", gap: "2px", alignItems: "center" }}
              >
                <img
                  src={`https://unavatar.io/github/${item.github}`}
                  alt={item.name}
                  style={{ height: "24px", borderRadius: "50%" }}
                />
                {item.github}
              </TableCell>
              <TableCell>
                <button type="button">
                  <IconEdit />
                </button>
                <button type="button" onClick={() => deleteHandler(item.id)}>
                  <IconTrash />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
