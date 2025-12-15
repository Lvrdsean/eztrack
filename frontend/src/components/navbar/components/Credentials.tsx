/* eslint-disable @typescript-eslint/no-explicit-any */
import "./Credentials.scss";
import { useEffect, useState } from "react";
import Table from "@/components/table/Table";
import { TableType, TableRow } from "@/types/Table";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Plus from "@/assets/svg/Plus";
import Eye from "@/assets/svg/Eye";
import Input from "@/components/input/Input";
import { auth } from "@/lib/firebase";

type CredentialRow = {
  id: number;
  company_credentials: string;
  username_credentials: string;
  password_credentials: string;
  login_link: string | null;
};

const BACKEND_URL = "http://localhost:5050";

const Credentials: React.FC = () => {
  const [isAddCredentialClick, setIsAddCredentialClick] = useState(false);

  const [credentials, setCredentials] = useState<CredentialRow[]>([]);
  const [pwVisibleById, setPwVisibleById] = useState<Record<number, boolean>>(
    {}
  );

  // form fields
  const [companyName, setCompanyName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLink, setLoginLink] = useState("");

  const loadCredentials = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const token = await user.getIdToken();

    const res = await fetch(`${BACKEND_URL}/profile/credentials`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      console.error("Failed to load credentials:", res.status);
      return;
    }

    const data = (await res.json()) as CredentialRow[];
    setCredentials(data);
  };

  useEffect(() => {
    loadCredentials();
  }, []);

  const togglePassword = (id: number) => {
    setPwVisibleById((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addCredential = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const token = await user.getIdToken();

    const res = await fetch(`${BACKEND_URL}/profile/credentials`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        companyName,
        username,
        password,
        loginLink,
      }),
    });

    if (!res.ok) {
      console.error("Failed to add credential:", res.status);
      return;
    }

    const newRow = (await res.json()) as CredentialRow;

    // add to top of list
    setCredentials((prev) => [newRow, ...prev]);

    // reset/close
    setCompanyName("");
    setUsername("");
    setPassword("");
    setLoginLink("");
    setIsAddCredentialClick(false);
  };

  return (
    <>
      <div className="credentials__container">
        <div className="credentials__credentials_header_container">
          <h2 className="credentials__header">Credentials</h2>
          <Button
            onClick={() => setIsAddCredentialClick((v) => !v)}
            type={ButtonType.TRANSPARENT}
          >
            <Plus />
          </Button>
        </div>

        <Table type={TableType.CREDENTIAL} row={TableRow.TOP}>
          <p className="credentials__label">Company Name</p>
          <p className="credentials__label">Username</p>
          <p className="credentials__label">Password</p>
          <p className="credentials__label">Log in Link</p>
        </Table>

        {credentials.length === 0 ? (
          <Table type={TableType.CREDENTIAL} row={TableRow.BOTTOM}>
            <p className="credentials__content">No credentials yet</p>
            <p className="credentials__content"></p>
            <p className="credentials__content"></p>
            <p className="credentials__content"></p>
          </Table>
        ) : (
          credentials.map((c, idx) => {
            const rowType =
              idx === credentials.length - 1 ? TableRow.BOTTOM : TableRow.MIDDLE;

            return (
              <Table key={c.id} type={TableType.CREDENTIAL} row={rowType}>
                <p className="credentials__content">{c.company_credentials}</p>
                <p className="credentials__content">{c.username_credentials}</p>

                <div className="credentials__password_container">
                  <input
                    className="credentials__password"
                    type={pwVisibleById[c.id] ? "text" : "password"}
                    value={c.password_credentials}
                    readOnly
                  />
                  <Button
                    onClick={() => togglePassword(c.id)}
                    type={ButtonType.TRANSPARENT}
                  >
                    <Eye />
                  </Button>
                </div>

                <Button
                  className="credentials__link_button"
                  onClick={() => {
                    if (c.login_link) {
                      window.open(c.login_link, "_blank");
                    }
                  }}
                  type={ButtonType.LINK}
                >
                  Link
                </Button>
              </Table>
            );
          })
        )}
      </div>

      {isAddCredentialClick && (
        <div className="credentials__add_credentials_container">
          <Input
            label="Company Name"
            type="text"
            placeholder="Company Name"
            value={companyName}
            onChange={(e: any) => setCompanyName(e.target.value)}
          />
          <Input
            label="Username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e: any) => setUsername(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e: any) => setPassword(e.target.value)}
          />
          <Input
            label="Log in Link"
            type="text"
            placeholder="https://..."
            value={loginLink}
            onChange={(e: any) => setLoginLink(e.target.value)}
          />
          <Button
            className="credentials__add_credentials_button"
            onClick={addCredential}
            type={ButtonType.BLUE}
          >
            Add
          </Button>
        </div>
      )}
    </>
  );
};

export default Credentials;