/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Button from "@/components/button/Button";
import "./Resumes.scss";
import Table from "@/components/table/Table";
import { TableType, TableRow } from "@/types/Table";
import Upload from "@/assets/svg/Upload";
import { useEffect, useRef, useState } from "react";
import { fileToBase64 } from "@/utils/Converter";
import { auth } from "@/lib/firebase";
import { ButtonType } from "@/types/Button";

type ResumeRow = {
  id: number;
  date: string;        // timestamp from Neon
  resume_name: string;
  resume_link: string | null;
};

const BACKEND_URL = "http://localhost:5050";

const Resumes = () => {

    const [resumes, setResumes] = useState<ResumeRow[]>([]);
    const [error, setError] = useState(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const uploadingRef = useRef(false);

    //Temporary icons
    const date = <span className="resumes__date_icon">📅 </span>;
    const fileName = <span className="resumes__file_icon">📄 </span>;

    const loadResumes = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const token = await user.getIdToken();
    const res = await fetch(`${BACKEND_URL}/profile/resumes`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error(`Failed to load resumes (${res.status})`);
    setResumes(await res.json());
    };

    useEffect(() => {
        loadResumes().catch((e) => setError(e.message));
    }, []);

    const handlePickFile = (e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault(); 
        if (uploadingRef.current) return;
        fileInputRef.current?.click();
    };

    const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            await uploadResume(file);
        } catch (err: any) {
            setError(err.message);
        } finally {
            e.target.value = "";
        }
    };

    async function uploadResume(file: File) {
        const user = auth.currentUser;
        if (!user) throw new Error("Not signed in");

        const token = await user.getIdToken();
        const fileBase64 = await fileToBase64(file);

        const res = await fetch(`${BACKEND_URL}/profile/resumes`, {
            method: "PUT",
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                fileBase64,
                mimeType: file.type,
                filename: file.name,
            }),
        });

        if (!res.ok) throw new Error(`Upload failed (${res.status})`);

        const newRow: ResumeRow = await res.json();
        setResumes((prev) => [newRow, ...prev]); // ✅ updates table immediately
    }

    async function previewResume(resumeId: number) {
        const user = auth.currentUser;
        const token = await user?.getIdToken();

        const res = await fetch(
            `${BACKEND_URL}/profile/resumes/${resumeId}/file`,
            { headers: { Authorization: `Bearer ${token}` } }
        );

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank"); // PDF preview
    }


    return (<>
        <div className="resumes__container">
            <div className="resumes__header_row">
            <h2 className="resumes__header">Resumes</h2>

            <Button onClick={handlePickFile} type={ButtonType.TRANSPARENT}>
                <Upload />
            </Button>
            </div>

            <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileSelected}
            style={{ display: "none" }}
            />
            <Table type={TableType.RESUME} row={TableRow.TOP}>
                <p className="resumes__label">Date</p>
                <p className="resumes__label">File Name</p>
            </Table>

            {resumes.length === 0 ? (
            <Table type={TableType.RESUME} row={TableRow.BOTTOM}>
                <p className="resumes__content">{date}—</p>
                <p className="resumes__content">{fileName}No resumes yet</p>
            </Table>
            ) : (
            resumes.map((r, idx) => (
                <Table
                key={r.id}
                type={TableType.RESUME}
                row={idx === resumes.length - 1 ? TableRow.BOTTOM : TableRow.MIDDLE}
                >
                <p className="resumes__content">
                    {date}{new Date(r.date).toLocaleDateString()}
                </p>
                <p
                    className="resumes__content"
                    style={{ cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => previewResume(r.id)}
                >
                    {fileName}{r.resume_name}
                </p>
                </Table>
            ))
            )}
        </div>
    </>);
};

export default Resumes;
