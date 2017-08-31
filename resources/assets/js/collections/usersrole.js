/**
* Class UsersRoleList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersRoleList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        model: app.UserRoleModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);
