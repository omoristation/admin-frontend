import { ButtonProps } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { copyToClipboard } from "@/lib/utils"
import { forwardRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

import { IconButton } from "./xui/icon-button"

interface NoteMenuProps extends ButtonProps {
    note: { private?: string; public?: string; uuid?: string; id?: number } //diy
}

export const NoteMenu = forwardRef<HTMLButtonElement, NoteMenuProps>((props, ref) => {
    const { t } = useTranslation()
    const [copy, setCopy] = useState(false)

    const switchState = async (text?: string) => {
        if (!text) {
            toast("Warning", {
                description: t("EmptyNote"),
            })
            return
        }

        if (!copy) {
            setCopy(true)
            await copyToClipboard(text)
            setTimeout(() => {
                setCopy(false)
            }, 2 * 1000)
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                {/*<IconButton
                    {...props}
                    ref={ref}
                    variant="outline"
                    size="icon"
                    icon={copy ? "check" : "clipboard"}
                />diy*/}
                <button 
                    {...props}
                    ref={ref}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent h-10 w-10 rounded-lg"
                >
                    {copy ? <IconButton ref={ref} variant="outline" size="icon" icon="check"/> : props.note.private}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem
                    onClick={() => {
                        //switchState(props.note.private) //diy
                        switchState(`sed -i 's/probe_test_port: [^ ]*/probe_test_port: ${props.note.private}/' /root/probetest/config.yml;pkill -f probetest`) //diy
                        window.open(`/dashboard/terminal/${props.note.id}`, "_blank") //diy
                    }}
                >
                    {/*t("Private")diy*/}
                    改端口
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => {
                        //switchState(props.note.public) //diy
                        switchState(`sed -i 's/uuid: [^ ]*/uuid: ${props.note.uuid}/' /root/probetest/config.yml;pkill -f probetest`) //diy
                    }}
                >
                    {/*t("Public")diy*/}
                    重装
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
})
