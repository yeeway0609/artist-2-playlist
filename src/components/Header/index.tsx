'use client'

import { LogOutIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import logoDark from '@/assets/logo-dark.png'
import logoLight from '@/assets/logo-light.png'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export default function Header() {
  const session = useSession()

  return (
    <header className="flex justify-between px-5 py-6">
      <Link href="/" className="flex items-center">
        <Image className="dark:hidden" src={logoLight} alt="logo - light" width={32} height={32} />
        <Image className="hidden dark:block" src={logoDark} alt="logo - dark" width={32} height={32} />
        <span className="ml-3 hidden text-xl font-semibold text-primary min-[425px]:inline">Artist2Playlist</span>
      </Link>

      {session.status === 'authenticated' && (
        <div className="flex items-center space-x-3">
          <Avatar className="size-8">
            <AvatarImage src={session.data?.user?.image ?? undefined} />
            <AvatarFallback>?</AvatarFallback>
          </Avatar>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={() => signOut()}>
                  <LogOutIcon className="size-4" />
                  <span className="sr-only">Log out</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Log out</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}
    </header>
  )
}
