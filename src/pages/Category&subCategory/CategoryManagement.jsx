import { Flex, Tabs } from "@mantine/core";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Category from "../../components/Category/Category";
import SubCategory from "../../components/Subcategory/SubCategory";
import PageTop from "../../components/Global/PageTop2";
import COLORS from "../../constants/Colors";
import { locationTabActions } from "../../store/reducers/locationTabReducer";

const PAGE_TITLE = "Category Management";

const tabValues = [
  {
    name: "Category",
    value: "category",
    element: Category,
  },
  {
    name: "Subcategory",
    value: "subcategory",
    element: SubCategory,
  },
];

const CategoryManagement = () => {
  const dispatch = useDispatch();

  const activeTabPersist = useSelector(
    (state) => state.locationTab.activeTabPersist,
  );

  const [activeTab, setActiveTab] = useState(activeTabPersist || "category");

  useEffect(() => {
    document.title = "Category Management | Food চাই";
  }, []);

  const changeActiveTab = (tab) => {
    dispatch(locationTabActions.setLocationTab({ activeTab: tab }));
    setActiveTab(tab);
  };

  return (
    <div>
      <Tabs
        variant="outline"
        value={activeTab}
        onChange={(value) => changeActiveTab(value)}
      >
        <Flex justify="space-between">
          <PageTop PAGE_TITLE={PAGE_TITLE} underline />
          <Tabs.List
            style={{
              display: "flex",
              flex: 1,
              justifyContent: "end",
            }}
          >
            {tabValues.map((tab, index) => (
              <Tabs.Tab
                key={index}
                value={tab.value}
                style={{
                  backgroundColor:
                    activeTab === tab.value ? COLORS.accent : "transparent",
                  color: activeTab === tab.value && COLORS.white,
                  fontWeight: "bold",
                }}
              >
                {tab.name}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Flex>

        {tabValues.map((tab, index) => (
          <Tabs.Panel key={index} value={tab.value}>
            <tab.element activeTab={activeTab} />
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
};

export default CategoryManagement;
