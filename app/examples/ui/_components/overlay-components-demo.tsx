"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function OverlayComponentsDemo() {
  return (
    <div className="space-y-8">
      {/* Dialog */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Dialog</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          모달 다이얼로그로 사용자 입력을 받을 수 있습니다.
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">다이얼로그 열기</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>프로필 수정</DialogTitle>
              <DialogDescription>
                프로필 정보를 수정합니다. 완료 후 저장 버튼을 클릭하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label htmlFor="dialog-name">이름</Label>
                <Input id="dialog-name" defaultValue="홍길동" />
              </div>
              <div>
                <Label htmlFor="dialog-email">이메일</Label>
                <Input id="dialog-email" defaultValue="hong@example.com" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">저장</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      <Separator />

      {/* AlertDialog */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">AlertDialog</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          중요한 액션 전에 확인을 요청하는 다이얼로그입니다.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">삭제하기</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                이 작업은 되돌릴 수 없습니다. 해당 데이터가 영구적으로
                삭제됩니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>취소</AlertDialogCancel>
              <AlertDialogAction>삭제</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>

      <Separator />

      {/* Sheet */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Sheet</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          화면 측면에서 슬라이드되어 나오는 패널입니다.
        </p>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">시트 열기</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>설정</SheetTitle>
              <SheetDescription>
                애플리케이션 설정을 변경합니다.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label htmlFor="sheet-name">이름</Label>
                <Input id="sheet-name" placeholder="이름을 입력하세요" />
              </div>
              <div>
                <Label htmlFor="sheet-email">이메일</Label>
                <Input id="sheet-email" placeholder="이메일을 입력하세요" />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </section>

      <Separator />

      {/* Popover */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Popover</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          클릭 시 나타나는 팝오버 컴포넌트입니다.
        </p>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">팝오버 열기</Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">크기 설정</h4>
                <p className="text-sm text-muted-foreground">
                  레이아웃의 크기를 조절합니다.
                </p>
              </div>
              <div className="grid gap-2">
                <div>
                  <Label htmlFor="width">너비</Label>
                  <Input id="width" defaultValue="100%" />
                </div>
                <div>
                  <Label htmlFor="height">높이</Label>
                  <Input id="height" defaultValue="auto" />
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </section>

      <Separator />

      {/* DropdownMenu */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">DropdownMenu</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          드롭다운 메뉴로 다양한 액션을 제공합니다.
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">메뉴 열기</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>내 계정</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>프로필</DropdownMenuItem>
            <DropdownMenuItem>설정</DropdownMenuItem>
            <DropdownMenuItem>알림</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>로그아웃</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <Separator />

      {/* Tooltip */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Tooltip</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          마우스를 올리면 추가 정보를 보여주는 툴팁입니다.
        </p>
        <TooltipProvider>
          <div className="flex gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">위에 마우스를 올려보세요</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>추가 정보가 여기에 표시됩니다</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </section>
    </div>
  );
}
