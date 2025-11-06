"use client";

import React, { useCallback, useRef } from "react";
import styled from "styled-components";
import { X, Upload } from "lucide-react";

export default function ImagePicker({
  multiple = true,
  files,
  onChange,
}: {
  multiple?: boolean;
  files: File[];
  onChange: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const pick = useCallback(() => inputRef.current?.click(), []);
  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (!selected.length) return;
    onChange(multiple ? [...files, ...selected] : [selected[0]]);
    e.currentTarget.value = "";
  };
  const removeAt = (i: number) => onChange(files.filter((_, idx) => idx !== i));

  return (
    <Box>
      <Grid>
        {files.map((f, i) => {
          const url = URL.createObjectURL(f);
          return (
            <Item key={i} title={f.name}>
              <img src={url} onLoad={() => URL.revokeObjectURL(url)} alt={f.name} />
              <button className="rm" onClick={() => removeAt(i)} title="إزالة">
                <X size={14} />
              </button>
            </Item>
          );
        })}
        <Pick onClick={pick} title="إضافة صور">
          <Upload size={18} />
          <span>إضافة</span>
        </Pick>
      </Grid>
      <input ref={inputRef} type="file" accept="image/*" multiple={multiple} style={{ display: "none" }} onChange={onPick} />
    </Box>
  );
}

const Box = styled.div`display:grid; gap:8px;`;
const Grid = styled.div`display:grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap:8px;`;
const Item = styled.div`
  position:relative; border:1px solid ${({theme})=>theme.border}; border-radius:12px; overflow:hidden; background:${({theme})=>theme.bgSoft};
  img{ display:block; width:100%; height:92px; object-fit:cover; }
  .rm{
    position:absolute; top:6px; inset-inline-end:6px;
    display:grid; place-items:center; width:26px; height:26px; border-radius:8px; border:1px solid rgba(239,68,68,.35);
    background:rgba(239,68,68,.08); color:#ef4444; cursor:pointer;
  }
`;
const Pick = styled.button`
  height:92px; border:1px dashed ${({theme})=>theme.border}; border-radius:12px; background:transparent; color:${({theme})=>theme.textSoft};
  display:grid; place-items:center; gap:6px; cursor:pointer;
`;
