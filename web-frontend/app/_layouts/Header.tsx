"use client";

import Image from "next/image";


import { Popover, PopoverContent, PopoverTrigger } from "@/app/_components/ui/Popover";
import { Button } from "@/app/_components/ui/Button";

import { signOut } from "next-auth/react";
import SvgIcon from "../_components/SvgIcon";

const Header = () => {
	return (
		<nav className="h-[72] border-b border-stroke-gray px-[24] flex items-center justify-between sticky top-0 bg-white z-40">
			<h3 className=""> Welcome Back!</h3>

			<div className="flex gap-[16]">
				<button type="button">
					<SvgIcon id="icon-default-analytics" />
				</button>
				
				<Popover>
					<PopoverTrigger>
						<Image
							alt="Sample user profile picture"
							src="/assets/patient.jpg"
							height={40}
							width={40}
							className="size-[40] rounded-full"
						/>
					</PopoverTrigger>
					<PopoverContent align="end" className="w-[250]">
						<Button 
							type="button" 
							onClick={() => signOut()}
							className="w-full"
						>
							Logout
						</Button>
					</PopoverContent>
				</Popover>
			</div>
		</nav>
	);
};

export default Header;
