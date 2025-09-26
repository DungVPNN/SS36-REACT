
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { toggleMenu } from "../redux/menuSlice";

import {
  DashboardOutlined,
  UserOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  FileTextOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";

export default function Sidebar() {
  const collapsed = useSelector((state: RootState) => state.menu.collapsed);
  const dispatch = useDispatch();

  const items = [
    { icon: <DashboardOutlined />, label: "Bảng điều khiển" },
    { icon: <UserOutlined />, label: "Tài khoản" },
    { icon: <AppstoreOutlined />, label: "Tài sản" },
    { icon: <BarChartOutlined />, label: "Thống kê" },
    { icon: <FileTextOutlined />, label: "Tài liệu" },
  ];

  return (
    <div
      style={{
        width: collapsed ? "60px" : "200px",
        background: "#001f3f",
        color: "white",
        minHeight: "100px",
        padding: "10px",
        transition: "width 0.3s",
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            alignItems: "center",
            gap: collapsed ? 0 : "10px",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          {item.icon}
          {!collapsed && <span>{item.label}</span>}
        </div>
      ))}

      <div
        onClick={() => dispatch(toggleMenu())}
        style={{
          marginTop: "20px",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        {collapsed ? <RightOutlined /> : <LeftOutlined />}
        {!collapsed && <span style={{ marginLeft: "10px" }}>Thu gọn</span>}
      </div>
    </div>
  );
}
