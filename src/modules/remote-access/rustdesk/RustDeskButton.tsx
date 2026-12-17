import Button from "@components/Button";
import { DropdownMenuItem } from "@components/DropdownMenu";
import FullTooltip from "@components/FullTooltip";
import { CircleHelpIcon, MonitorSmartphoneIcon } from "lucide-react";
import * as React from "react";
import { usePermissions } from "@/contexts/PermissionsProvider";
import { Peer } from "@/interfaces/Peer";
import { isMobileOS } from "@/modules/remote-access/osSupport";

type Props = {
  peer: Peer;
  isDropdown?: boolean;
};

const TOOLTIP =
  "Abre RustDesk (debe estar instalado) contra la IP Netbird del peer, puerto 21118 (conexión directa)";

export const RustDeskButton = ({ peer, isDropdown = false }: Props) => {
  const { permission } = usePermissions();

  if (isMobileOS(peer?.os)) return null;

  const disabled = !peer.connected || !permission.peers.update;

  const openRustDesk = () => {
    window.location.href = `rustdesk://${peer.ip}:21118`;
  };

  return (
    <div>
      <FullTooltip
        className={"w-full"}
        side={isDropdown ? "left" : "top"}
        content={<div className={"max-w-xs text-xs"}>{TOOLTIP}</div>}
      >
        {isDropdown ? (
          <DropdownMenuItem
            onClick={openRustDesk}
            disabled={disabled}
            className={"w-full"}
          >
            <div className={"flex gap-3 items-center w-full"}>
              <MonitorSmartphoneIcon size={14} className={"shrink-0"} />
              RustDesk
            </div>
          </DropdownMenuItem>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={openRustDesk}
            disabled={disabled}
          >
            <MonitorSmartphoneIcon size={16} />
            RustDesk
            {disabled && <CircleHelpIcon size={12} />}
          </Button>
        )}
      </FullTooltip>
    </div>
  );
};
