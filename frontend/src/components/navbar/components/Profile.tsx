/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import "./Profile.scss";
import ProfileIcon from "@/assets/svg/ProfileIcon";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";
import { useEffect, useRef, useState } from "react";
import AuthService from "@/services/AuthService";
import { auth } from "@/lib/firebase";
import { fileToBase64 } from "@/utils/Converter";

const Profile = () => {

    const [picUrl, setPicUrl] = useState<string | null>(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        (async () => {
            const url = await AuthService.fetchProfilePicBlobUrl();
            if (active) setPicUrl(url);
        })();
        return () => { active = false; };
    }, []);

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const uploadingRef = useRef(false);

    const handlePickFile = (e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault(); 
        if (uploadingRef.current) return;
        fileInputRef.current?.click();
    };

    const handleFileSelected = async (e?: React.ChangeEvent<HTMLInputElement>) => {
        const file = e?.target.files?.[0];
        if (!file) return; // user canceled

        if (uploadingRef.current) return;
        uploadingRef.current = true;

        try {
            await uploadProfilePic(file); 
            await loadProfilePic();
        } finally {
            uploadingRef.current = false;
            e.target.value = "";
        }
    };

    async function uploadProfilePic(file:any ) {
        try{
            const user = auth.currentUser;
            if (!user) throw new Error("Not signed in");

            const token = await user.getIdToken();
            const imageBase64 = await fileToBase64(file);

            await fetch(`http://localhost:5050/profile/picture`, {
                method: "PUT",
                headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                imageBase64,
                mimeType: file.type, // recommended if you added mime column
                }),
            });
        } catch (err: any) {
            console.error("Profile Pic error:", err);
            setError(err.message);
        }
    
    }

    async function loadProfilePic() {
        const user = auth.currentUser;
        if (!user) return;

        const token = await user.getIdToken();
        const res = await fetch("http://localhost:5050/profile/picture", {
            headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error(`Picture load failed (${res.status})`);

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setPicUrl(url);
        }

    return (
        <div className="profile__container">
            {picUrl ? <img src={picUrl} alt="Profile" /> : <ProfileIcon className="profile__pfp" />}
            
            <input 
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelected}
                style={{ display: "none" }}
            />
            <Button onClick={handlePickFile} type={ButtonType.TRANSPARENT}>
                <Upload />
            </Button>
        </div>
    );
};

export default Profile;
