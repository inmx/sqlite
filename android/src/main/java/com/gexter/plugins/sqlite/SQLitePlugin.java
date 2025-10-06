package com.gexter.plugins.sqlite;

import com.getcapacitor.Logger;

public class SQLitePlugin {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
