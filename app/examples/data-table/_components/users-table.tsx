"use client";

import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { mockUsers, type UserRow, type UserRole, type UserStatus } from "@/lib/data/examples";
import { StatusBadge } from "./status-badge";

type SortField = keyof UserRow;
type SortDirection = "asc" | "desc";

const allRoles: UserRole[] = ["관리자", "편집자", "뷰어", "작성자"];
const allStatuses: UserStatus[] = ["활성", "비활성", "대기중", "차단됨"];

function SortButton({
  field,
  children,
  onSort,
}: {
  field: SortField;
  children: React.ReactNode;
  onSort: (field: SortField) => void;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8"
      onClick={() => onSort(field)}
    >
      {children}
      <ArrowUpDown className="ml-1 h-3 w-3" />
    </Button>
  );
}

export function UsersTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  // 필터 + 정렬 처리
  const filteredUsers = useMemo(() => {
    let result = [...mockUsers];

    // 검색 필터
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    // 역할 필터
    if (roleFilter !== "all") {
      result = result.filter((u) => u.role === roleFilter);
    }

    // 상태 필터
    if (statusFilter !== "all") {
      result = result.filter((u) => u.status === statusFilter);
    }

    // 정렬
    result.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const compare = typeof aVal === "number"
        ? (aVal as number) - (bVal as number)
        : String(aVal).localeCompare(String(bVal), "ko");
      return sortDirection === "asc" ? compare : -compare;
    });

    return result;
  }, [searchQuery, roleFilter, statusFilter, sortField, sortDirection]);

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  }

  function toggleSelect(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function toggleSelectAll() {
    if (selectedIds.size === filteredUsers.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredUsers.map((u) => u.id)));
    }
  }

  function handleDeleteSelected() {
    toast.success(`${selectedIds.size}개 항목 삭제 (데모)`, {
      description: `선택된 ID: ${Array.from(selectedIds).join(", ")}`,
    });
    setSelectedIds(new Set());
  }

  return (
    <div className="space-y-4">
      {/* 필터 영역 */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="이름 또는 이메일 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="sm:max-w-xs"
        />
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="sm:w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체 역할</SelectItem>
            {allRoles.map((role) => (
              <SelectItem key={role} value={role}>
                {role}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="sm:w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체 상태</SelectItem>
            {allStatuses.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedIds.size > 0 && (
          <Button variant="destructive" size="sm" onClick={handleDeleteSelected}>
            선택 삭제 ({selectedIds.size})
          </Button>
        )}
      </div>

      {/* 테이블 */}
      <ScrollArea className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={
                    filteredUsers.length > 0 &&
                    selectedIds.size === filteredUsers.length
                  }
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead>
                <SortButton field="id" onSort={handleSort}>ID</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="name" onSort={handleSort}>이름</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="email" onSort={handleSort}>이메일</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="role" onSort={handleSort}>역할</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="status" onSort={handleSort}>상태</SortButton>
              </TableHead>
              <TableHead>
                <SortButton field="createdAt" onSort={handleSort}>가입일</SortButton>
              </TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                  검색 결과가 없습니다.
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id} data-state={selectedIds.has(user.id) ? "selected" : undefined}>
                  <TableCell>
                    <Checkbox
                      checked={selectedIds.has(user.id)}
                      onCheckedChange={() => toggleSelect(user.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{user.id}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <StatusBadge status={user.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.createdAt}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => toast.info(`${user.name} 상세 보기 (데모)`)}
                        >
                          상세 보기
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => toast.info(`${user.name} 수정 (데모)`)}
                        >
                          수정
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => toast.error(`${user.name} 삭제 (데모)`)}
                        >
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      {/* 하단 정보 */}
      <p className="text-sm text-muted-foreground">
        총 {filteredUsers.length}명 중 {selectedIds.size}명 선택됨
      </p>
    </div>
  );
}
